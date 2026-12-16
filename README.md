# xq-image-captcha

图像字符验证码的**前端组件**，TypeScript + SCSS 实现，UI 基于 **Bootstrap 5.3**。弹窗里显示一张字符图，用户输入图中字符，**填满后端约定的字符数即自动提交**（与点选／滑动包一致，不需要按「确定」），组件采集答案并上报检验；`dual` 模式下通过后拿到一次性令牌写入宿主表单、表单提交时再由后端二次校验，`backend_only` 模式下凭后端会话状态放行。

配套后端：[`xqkeji/xq-app-admin`](https://github.com/xqkeji/xq-app-admin)，由它提供两个接口：`/admin/user/captchadata`（GET，生成验证码数据）与 `/admin/user/captchacheck`（POST，检验）。本包只负责交互与上报，宿主按这两个地址配置即可。同族组件：点选版 `xq-click-captcha`、滑动拼图版 `xq-slide-captcha`，三者互不依赖，共用 [`xq-captcha-core`](https://github.com/xqkeji/xq-captcha-core)；它们在 PHP 站点侧对应的 Composer 资源包分别是 [`xqkeji/xq-res-click-captcha`](https://github.com/xqkeji/xq-res-click-captcha)、[`xqkeji/xq-res-slide-captcha`](https://github.com/xqkeji/xq-res-slide-captcha) 与本包。

> **后端现状**（按 `xq-app-admin` 与 `xqkeji` 框架源码核对）：`captchadata` 已按 `type` 分 `click` / `slide` / `image` 三支，image 支路的 `char_count` 出自 `xqkeji\captcha\image\ImageDisplay::data()` 的 `strlen(phrase)`，长度取 `Phrase::buildPhrase()` 的 `length`（默认 **5**，字符集 `abcdefghijklmnpqrstuvwxyz123456789`）。接真实后端有三条口径要注意：
>
> 1. **出图地址要带 `?type=image`**。内核请求 `dataUrl` 时不追加任何参数（`DataClient.load()` 的 GET 不带 body），动作侧的 `type` 依次取路由 propertys、URL 的 `?type=`，都没有时**默认按 `slide` 出图**——裸地址会拿到滑块载荷，被组件判成「验证码数据格式不正确」。PHP 侧表单元素本来就是 `App::url("captchadata", ["type": type])`，同族 JS 包的示例同理。
> 2. **`hint` 不带字符数**：长度只在 `char_count` 这一个键里，组件把后端 `hint` 原样显示。
> 3. **image 的校验侧固定 `backend_only`**。`xqkeji\captcha\image\ImageVerifier` 不读 `verify_mode`，AJAX 检验通过只置会话状态、**不签发可用令牌**，宿主表单提交按会话状态幂等放行。要真开 `dual`，改动落在 `ImageVerifier` 的 SuccessHandler 取值处，前端这边不用动（组件两种模式都已实现，演示页用模拟后端把两条都跑通）。
>
> 另有会话级出图限流（默认 30 次 / 60 秒）与失败计数上限 `max_error_count`（默认 10，可配 1–100）：「填满即自动提交」把错字变成一次校验请求，成本落在这两个预算里。

组件弹窗使用 Bootstrap 的 `modal` / `modal-dialog` / `modal-content` / `input-group` / `form-control` / `btn` / `btn-close` / `spinner-border` / `alert` 等组件，显隐、遮罩、ESC 关闭、焦点管理与 body 滚动锁定全部交给 Bootstrap 的 Modal JS；主题走 Bootstrap 的 `data-bs-theme` 属性与 `--bs-*` 设计令牌，不另建色板。

## Composer 安装（本包）

本仓库是 `xq-image-captcha` 前端产物的 **Composer 资源包**：只装构建产物（`src/js/`、`src/css/`），不含 PHP 代码。

```bash
composer require xqkeji/xq-res-image-captcha
```

`composer.json` 的 `extra` 钩子（由 `xqkeji/composer` 执行）在 install / update / uninstall 时把包内 `src/` 拷到站点的 `www/asset/xq-image-captcha/`，卸载时删除该目录，所以站点里的实际地址是：

```
www/asset/xq-image-captcha/js/xq-image-captcha.min.js   ->  /asset/xq-image-captcha/js/xq-image-captcha.min.js
www/asset/xq-image-captcha/css/xq-image-captcha.min.css  ->  /asset/xq-image-captcha/css/xq-image-captcha.min.css
```

宿主应用（如 `xq-app-admin`）在 `src/config/container.php` 的 `asset` 里按页面分组登记，路径相对 `www/asset/`；`bootstrap.min.css` 必须排在组件 CSS 之前：

```php
'asset' => [
    'js' => [
        'xq-image-captcha' => [
            'xq-image-captcha/js/xq-image-captcha.min.js',
        ],
    ],
    'css' => [
        'xq-image-captcha' => [
            'bootstrap/css/bootstrap.min.css',
            'xq-image-captcha/css/xq-image-captcha.min.css',
        ],
    ],
],
```

IIFE 产物已内联 Bootstrap Modal 的 JS，这个分组里不必再带 `bootstrap.bundle.min.js`（页面其它组件需要时照旧带上）。

**`dataUrl` 要带 `?type=image`**：内核请求 `dataUrl` 时不追加参数，后端在拿不到 `type` 时默认按 `slide` 出图，裸地址会被本组件判成「验证码数据格式不正确」（原因见开头「后端现状」第 1 条）。

下面的「环境要求」「快速开始」「目录结构」「构建说明」说的是产物来源仓库 [`xqkeji/xq-image-captcha`](https://github.com/xqkeji/xq-image-captcha)（npm 包 `xq-image-captcha` 的源码），本仓库不跑这些命令。

## 环境要求

- Node.js `^20.19.0 || >=22.12.0`（Vite 8 的 engines 要求；本仓库在 v24 上验证）
- 组件库构建：unbuild + esbuild + sass + clean-css-cli；演示页构建：Vite 8
- 浏览器：支持 `fetch`、`AbortController`、`matchMedia`、`aspect-ratio` 的现代浏览器
- Bootstrap 5.3 CSS：宿主页面先加载它，再加载本包的 `dist/css/`（组件样式只补充布局规则）

## 快速开始

```bash
npm install
npm run build      # 组件库产物 → dist/
npm run html       # 演示页产物 → html/
npm run dev        # 开发服务器，演示页在 http://localhost:5173/
npm run typecheck  # tsc --noEmit
```

| 命令 | 说明 |
| --- | --- |
| `npm run build` | 构建可发布组件库：`dist/index.mjs`、`index.cjs`、`index.d.ts`，`dist/js/` 下的浏览器 JS（含压缩版），`dist/css/` 下的样式（含压缩版） |
| `npm run html` | 只构建演示页到 `html/`，可被浏览器直接打开 |
| `npm run dev` | 启动 Vite 开发服务器 |
| `npm run typecheck` | 只做类型检查，不产出文件 |
| `npm run preview` | 预览 `html/` 里的演示页 |

两种构建互不覆盖：`build` 只写 `dist/`，`html` 只写 `html/`。`dist/` 是唯一发布目录（`files: ["dist"]`），不含演示页、演示后端或第三方素材；`html/` 不参与发布。

## 安装与引入

```bash
npm i xq-image-captcha
```

```ts
import { ImageCaptcha } from 'xq-image-captcha';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'xq-image-captcha/dist/css/xq-image-captcha.min.css';
```

`bootstrap` 是本包的运行时依赖：模块构建（ESM/CJS）把它列为 external，由宿主打包器自行解析；浏览器 IIFE 构建会把所需 Modal 逻辑内联进去。`dist/css/` 只补充 Bootstrap 未覆盖的布局规则，两种引入方式都请**先加载 Bootstrap 5.3 的 CSS**，再加载组件 CSS。

不用打包器时，把 `dist/css/` 与 `dist/js/` 拷到站点静态目录，并**先引入 Bootstrap 5.3 的 CSS**（IIFE 脚本已内联 Modal JS）；页面级实例自动挂到 `window.xqImageCaptcha`。

```html
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8" />
  <link rel="stylesheet" href="/asset/bootstrap/css/bootstrap.min.css" />
  <link rel="stylesheet" href="/asset/xq-image-captcha/css/xq-image-captcha.min.css" />
</head>
<body>
  <form action="/login" method="post"><!-- 不要加 novalidate -->
    <input name="username" />
    <input name="password" type="password" />
    <!-- 触发元素：点击后弹出 Bootstrap 模态框 -->
    <div class="xq-captcha"></div>
    <!-- 守卫输入框：未通过验证时由浏览器原生拦截提交 -->
    <input type="text" name="xq_captcha_token" class="xq-captcha-guard visually-hidden"
           tabindex="-1" autocomplete="off" data-xq-guard-text="请先完成人机验证" />
    <button type="submit">登录</button>
  </form>

  <script src="/asset/xq-image-captcha/js/xq-image-captcha.min.js"></script>
  <script>
    xqImageCaptcha
      .init({
        dataUrl: '/admin/user/captchadata?type=image',
        checkUrl: '/admin/user/captchacheck',
        inputName: 'xq_captcha_token'
      })
      .onSuccess(function (token) {
        console.log('验证通过，令牌：', token);
      })
      .onFail(function (message) {
        console.warn('验证失败：', message);
      });
  </script>
</body>
</html>
```

路径按实际站点静态目录调整。脚本方式下**不用设置 `transport`**：全局实例的默认传输层就是内置 `FetchTransport`，会请求上面的 `dataUrl` / `checkUrl`。要自定义传输层请用模块方式传入。验证通过后组件写入令牌字段，由后端二次校验；令牌字段支持「宿主页静态守卫」和「组件动态插入」两种模式，见下方「表单提交守卫」。要自定义实例可用模块方式的 `installGlobal()`。

## 集成到宿主页面

```html
<form action="/login" method="post">
  <input name="username" />
  <input name="password" type="password" />
  <!-- 触发元素：统一使用 .xq-captcha，可匹配多个 -->
  <div class="xq-captcha"></div>
  <!-- 可选：静态守卫输入框，启用 HTML5 原生拦截（推荐） -->
  <input type="text" name="xq_captcha_token" class="xq-captcha-guard visually-hidden"
         tabindex="-1" autocomplete="off" data-xq-guard-text="请先完成人机验证" />
  <button type="submit">登录</button>
</form>
```

### 表单提交守卫

组件本身不拦截表单提交。若希望「验证没通过时表单提交不了、并给出原生提示」，在表单里预置上面的守卫输入框即可——它用 Bootstrap `visually-hidden` 隐藏但可聚焦，组件通过 `setCustomValidity` 控制它：未通过时带上 `data-xq-guard-text` 的提示让浏览器拦截提交，通过后清空提示并写入令牌。要点：

- **守卫不是安全边界。** `setCustomValidity` 与隐藏字段只存在于浏览器里，curl、改 DOM、直接打接口都能绕过它；服务端必须自己校验令牌（`xqkeji/captcha` 的 `SecondaryToken::verify($token, $type)`），组件的拦截只是让用户早点看到提示。
- **表单不要加 `novalidate`**，否则原生验证失效。
- 守卫输入框按 `inputName`（默认 `xq_captcha_token`）在触发器所属表单内查找，多实例各自在自己的表单里不会串写。
- `backend_only` 模式通过后无令牌，守卫仍会放行，但不写值；安全仍然靠后端会话校验兜底。
- 若页面不放守卫输入框，组件回退到旧行为：通过时动态插入 `type=hidden` 字段，不提供原生拦截——此时请自行在 submit 里用 `captcha.result()` 判断，并由后端二次校验兜底。

```ts
import { ImageCaptcha } from 'xq-image-captcha';
import 'xq-image-captcha/dist/css/xq-image-captcha.min.css';

const captcha = new ImageCaptcha({
  dataUrl: '/admin/user/captchadata?type=image',
  checkUrl: '/admin/user/captchacheck',
  inputName: 'xq_captcha_token',
  theme: 'auto',
});

captcha
  .onSuccess((token) => { /* dual 模式拿到一次性令牌，已自动写入守卫输入框 */ })
  .onFail((message) => { /* 展示或上报失败原因 */ })
  .init();
```

`init()` 可重复调用：会先解绑旧监听再重新绑定，不会叠加。单页应用卸载组件时调用 `dispose()`，释放监听、计时器、Bootstrap Modal 实例与弹窗 DOM。

`src/captcha/index.ts` 另外导出一个页面级默认实例 `imageCaptcha`（弹窗 DOM 是单例，一个页面共用它即可），以及 `installGlobal()`——显式挂到 `window.xqImageCaptcha`，供不用模块打包器的宿主页面直接取用。

## 配置项

默认值唯一真源是 [`src/captcha/core/options.ts`](src/captcha/core/options.ts) 的 `DEFAULT_OPTIONS`（基础键继承 core 的 `BASE_OPTIONS`），`init()` / 构造函数传入的对象浅覆盖同名键（`copyright` 单独深合并一层）。

| 键 | 默认 | 说明 |
| --- | --- | --- |
| `handleDom` | `.xq-captcha` | 触发元素选择器，可匹配多个 |
| `dataUrl` | `/admin/user/captchadata` | 生成验证码数据的接口（GET）；接 `xq-app-admin` 时要写成 `/admin/user/captchadata?type=image`，见「接口契约」 |
| `checkUrl` | `/admin/user/captchacheck` | 检验验证码的接口（POST） |
| `placeholder` | `点击按钮进行验证` | 触发元素初始文案 |
| `hintText` | `请输入图中的字符` | 提示条兜底文案（后端下发 `hint` 时优先用后端的） |
| `codePlaceholder` | `请输入字符` | 输入框占位文案 |
| `submitText` | `确定` | 提交按钮文案；**仅当后端未下发 `char_count` 时该按钮才显示**，正常轮次由「填满即交」接管 |
| `emptyText` | `请先输入验证码` | 输入为空就提交时的提示，**此时不发请求** |
| `successText` | `✓ 验证成功` | 通过后触发元素文案 |
| `failText` | `验证失败，请重试` | 兜底失败文案（后端有 message 时优先用后端的） |
| `showClose` | `true` | 是否显示 Bootstrap `btn-close` 关闭按钮 |
| `showRefresh` | `true` | 是否显示刷新按钮，同时决定「点图换一张」是否绑上 |
| `showRipple` | `true` | 是否显示触发按钮上的呼吸点动画 |
| `theme` | `auto` | `auto` / `light` / `dark`，写入弹窗的 `data-bs-theme` |
| `inputName` | `xq_captcha_token` | 令牌字段名，守卫输入框与动态输入框都用它；**留空则不写入** |
| `autoInsertInput` | `true` | 回退模式下是否自动插入 `type=hidden` 输入框（守卫模式不受此影响） |
| `guardText` | `请先完成人机验证` | 守卫输入框未通过时的提示；页面元素的 `data-xq-guard-text` 优先 |
| `timeout` | `10000` | 请求超时毫秒数 |
| `legacyOkText` | `false` | 是否把非 JSON 的纯文本 `ok` / `true` / `1` 也判为通过，只为兼容 1.x 老后端 |
| `copyright` | `{ text: '© xqkeji.cn', url: 'https://xqkeji.cn/', title: 'xqkeji.cn' }` | 弹窗底部版权行 |
| `transport` | 内置 `FetchTransport` | 自定义传输层，演示页注入本地模拟后端时使用 |

`transport` 是一个单方法接口，实现它就能接管全部请求（例如走宿主自己的 axios 实例）：

```ts
interface Transport {
  /** 2xx 时 resolve 响应文本，其余情况 reject HttpError；signal 中止时 reject AbortError。 */
  request(
    method: 'GET' | 'POST',
    url: string,
    data?: Record<string, unknown>,
    signal?: AbortSignal,
  ): Promise<string>;
}
```

**默认不用管 `transport`**：`init()` 不传它时，`createTransport()` 会创建一个 `FetchTransport(timeout)`，直接请求上面两个默认地址。要显式指定或调整超时：

```ts
import { ImageCaptcha, FetchTransport } from 'xq-image-captcha';

const captcha = new ImageCaptcha();
captcha.init({
  dataUrl: '/admin/user/captchadata?type=image',
  checkUrl: '/admin/user/captchacheck',
  transport: new FetchTransport(10000),
});
```

演示页把开关放在 [`src/main.ts`](src/main.ts) 顶部，一处同时切换组件请求和表单二次验证：

```ts
// src/main.ts
const USE_REAL_BACKEND = false; // 改成 true 即走真实 xq-app-admin 接口
const backend: Transport = USE_REAL_BACKEND
  ? new FetchTransport(10000)
  : new MockBackend();
```

内置 `FetchTransport` 用 `application/json` 提交（请求体为 JSON）、`credentials: 'same-origin'` 带上同源 Cookie（答案存在后端会话里），超时用 `AbortController` 中断。`HttpError.status` 沿用上游语义：`-1` 超时、`0` 网络错误、其余为 HTTP 状态码。

组件每轮请求都带自己的 `AbortSignal`：换图、关闭弹窗、`dispose()` 都会中止在途请求，被中止的响应既不画图也不报错（reject `AbortError`，内核直接丢弃这一轮）。自定义 `transport` 时要转发这个 `signal`，否则旧图会画到新轮次上。

> 后端需按 JSON 请求体解析（PHP 用 `json_decode(file_get_contents('php://input'), true)`，`$_POST` 不会填充）。

## 实例 API

| 方法 | 说明 |
| --- | --- |
| `init(options?)` | 应用配置、构建弹窗、绑定触发元素。返回 `this` |
| `show()` / `hide()` | 打开 / 关闭 Bootstrap 模态框（打开时自动拉取一轮新图） |
| `refresh()` | 换一轮新的字符图，同时清空输入框并去掉无效标记 |
| `reset()` | 回到未验证状态，清掉令牌与守卫输入框。返回 `this` |
| `result()` | 本轮是否已通过 |
| `getToken()` | 一次性令牌，未通过或 `backend_only` 时为 `null` |
| `getCaptchaType()` | 恒为 `image`（保留方法以兼容统一调用口径） |
| `getCode()` | 本包扩展：当前输入框里已 `trim` 的字符，宿主可用于自查或回填 |
| `setTheme(theme)` | 运行时切换主题。返回 `this` |
| `dispose()` | 释放监听、计时器、Bootstrap Modal 实例与弹窗 DOM |

## 回调

全部返回 `this`，可链式调用。

| 方法 | 签名 | 触发时机 |
| --- | --- | --- |
| `onSuccess` | `(token: string \| null) => void` | 检验通过。dual 首次通过时 token 非空 |
| `onFail` | `(message: string) => void` | 检验失败或请求出错 |
| `onShow` / `onHide` | `() => void` | 弹窗显示 / 隐藏 |
| `onClose` | `() => void` | 用户主动关闭（`btn-close`、ESC 或点击遮罩） |
| `onRefresh` | `(type, switched) => void` | 换图完成。`type` 恒为 `image`，`switched` 恒为 `false`（签名保留以兼容统一口径） |
| `onReset` | `() => void` | 复位完成 |

## 接口契约

默认即 `xq-app-admin` 提供的 `dataUrl = /admin/user/captchadata` 与 `checkUrl = /admin/user/captchacheck`；若宿主把它们挂在别的路径下，用配置项覆盖即可。**本包必须给 `dataUrl` 带上 `?type=image`**（如 `/admin/user/captchadata?type=image`），除非宿主已在路由 propertys 里把该动作的 `type` 固定成 `image`。

### GET `dataUrl`

组件不给这个请求追加任何查询参数（既没有时间戳也没有随机串），缓存行为由后端响应头决定；`type` 只能由宿主写在地址里或由路由固定。

响应体必须是 JSON。`xq-app-admin` 的实际返回是信封 `{code:200, data:{…}}` 且 **`success` 已被 action 剥掉**（`Captchadata.zep` 里 `unset data["success"]`）——内核的 `unwrap()` 认这个信封，`code === 200` 时补出 `success: true` 再校验，所以两种写法都吃：既接受裸对象 `{success:true, type:'image', …}`，也接受 `{code:200, data:{type:'image', …}}`。校验落在解包后的对象上：`success` 为 boolean、`type` 为 `image`/`null`、`image_base64` 为 string，否则抛「验证码数据格式不正确」；`code` 非 200 或 `success: false` 时抛后端 `message`（限流命中就是这条）。

| 键 | 说明 |
| --- | --- |
| `success` | 后端限流时为 `false` |
| `type` | `image`（或 `null`，老后端兼容） |
| `image_base64` | 数据 URI，`bg_width × bg_height` 的字符图 |
| `bg_width` / `bg_height` | 画布尺寸，前端据此设置 canvas 的 `width`/`height` 属性 |
| `char_count` | 字符数：既决定输入框的 `maxlength`，也是「填满即自动提交」的触发长度。缺省或 `0` 表示不限长、不自动提交，改由「确定」按钮手动提交 |
| `hint` | 提示文字。后端 `ImageDisplay::data()` 下发的是 `App::t("please input a valid captcha")`（「请输入一个合法的图像验证码」），**不含字符数**；长度只由 `char_count` 一个键表达 |
| `challenge_id` | 本轮图片的挑战标识。组件把它绑在当前轮次上（`roundId`），校验时原样带回；缺失时退回「按会话存一份」的旧路径 |

**答案（正确字符）绝不下发**，只下发图片。

### POST `checkUrl`

| 场景 | JSON 请求体字段 |
| --- | --- |
| 字符检验 | `code`（字符串，用户输入已 `trim`）+ `challenge_id` |
| 二次验证 | `token`（由宿主表单提交，不经组件） |

`challenge_id` 由组件自动附加，宿主不用管。它绑在「当前显示的这张图」上：换图、重置、校验返回 202 时都会清空并重新取图；**校验请求永远不带 `token`**（core 的 `buildCheckPayload()` 显式删除），否则会触发令牌二次校验并把令牌消费掉。

响应规范化为 `{success, token, message}`，判定默认拒绝：显式 `success` 布尔值优先（`{code:200, data:{success:false}}` 算失败），没有显式 `success` 才认成功信号 `code === 200`（严格等号）或 `status === 'ok' | 'success'`，非 JSON 响应一律失败。老后端返回纯文本 `ok` / `"ok"` / `true` / `1` 时需 `legacyOkText: true` 显式开启，默认关闭。`token` / `message` 按「数据层优先、顶层兜底」取值，`message` 再退回 `error` 字段、`failText`。

### 验证模式

- **dual**：首次字符校验通过后后端签发一次性令牌（`bin2hex(random_bytes(32))`，TTL 300 秒），组件写入守卫输入框；宿主表单提交时带 `token` 二次校验，**用过即毁**——重复使用同一令牌会被判「验证令牌已被使用」。
- **backend_only**：不签发令牌，验证状态存后端会话；宿主表单提交不带令牌，凭会话已验证状态**幂等放行**。
- 后端 image 支路目前**只走 `backend_only`**（`ImageVerifier` 不读 `verify_mode`），所以真实环境拿不到令牌；组件侧两种模式都已实现，`dual` 等后端补 SuccessHandler 后即可直接用。演示页用模拟后端把两条都跑通。

### 宿主表单复位契约

宿主表单提交失败时派发 `document` 级事件 `xq.form.error`，组件复位到未验证状态并换一轮新图。仅当事件目标就是本实例触发器所属的那张表单时才响应——同页多实例共用 `.xq-captcha` 选择器，按「表单里有没有触发器」匹配会让别人家的表单报错也把本实例拖去重来一遍。触发元素统一为 `.xq-captcha`；弹窗内部选择器见下表。

## DOM 与样式契约

选择器集中在 [`src/captcha/core/selectors.ts`](src/captcha/core/selectors.ts)。除了公开的 `.xq-captcha`，弹窗内部一律使用 `xq-captcha-*` 命名空间——与点选／滑动包共用同一套内部类名，弹窗根节点则另带本包私有 class 与 id。

| 用途 | 选择器 / 标记 |
| --- | --- |
| 触发元素（公开，唯一约定） | `.xq-captcha` |
| Bootstrap 模态框 | `#xq-image-captcha-modal`（`.modal.fade.xq-captcha-modal.xq-image-captcha-modal`） |
| 模态内容盒（抖动作用处） | `.xq-captcha-modal .modal-content` |
| 关闭按钮 | Bootstrap `.btn-close` + `data-bs-dismiss="modal"` |
| 字符图画布 | `.xq-captcha-image`（`<canvas>`，`d-block w-100 h-auto rounded`） |
| 点图换一张手势态 | `.xq-captcha-image.xq-captcha-image-refresh`（仅当 `showRefresh` 为真时才渲染该 class） |
| 答案输入框 | `.xq-captcha-code`（Bootstrap `.form-control`，失败时加 `.is-invalid`） |
| 提交按钮 | `.xq-captcha-submit`（Bootstrap `.btn.btn-primary`；本轮 `char_count` 已知时被加 `.d-none` 藏掉，由填满自动提交接管） |
| 加载遮罩 | `.xq-captcha-loading`（内含 Bootstrap `.spinner-border`，出图失败时加 `.xq-captcha-loading-error`） |
| 提示条 | `.xq-captcha-hint`（Bootstrap `.alert.alert-primary`） |
| 错误 / 成功反馈条 | `.xq-captcha-message` + 修饰 `.xq-captcha-message--error` / `.xq-captcha-message--ok`（Bootstrap `.alert`，绝对定位浮在画布下沿、`pointer-events: none`） |
| 刷新按钮 | `.xq-captcha-refresh`（Bootstrap `.btn.btn-sm.btn-outline-secondary` + 文本 `↻`） |
| 触发器呼吸点 | `.xq-captcha.xq-captcha-pulse` |
| 触发器通过态 | `.xq-captcha.btn-success`（由 hooks 声明，通过时摘掉 `btn-outline-primary`） |
| 防重复绑定标记 | 画布与刷新按钮上的 `data-xq-image-captcha-bound="1"`（core 的 `bindButton()` 写入） |

弹窗结构为 Bootstrap 标准三层：`.modal > .modal-dialog.modal-dialog-centered > .modal-content > .modal-header / .modal-body / .modal-footer`。遮罩由 Modal JS 动态插入的 `.modal-backdrop` 提供，组件不再自建遮罩或接管 `body.style.overflow`。

画布 `.xq-captcha-image` 以 CSS 宽度 100% / 高度 `auto` 显示，由 `width` / `height` 属性的固有比例推出尺寸；后端改画布尺寸时前端样式无需跟着改。切换图片时画布用 `visibility` 隐藏而非 `hidden`，舞台高度不会塌，加载遮罩尺寸始终一致。

反馈条放进舞台容器（core 的 `ModalShellSpec.messages.container`），靠 `.xq-captcha-message` 绝对定位贴住画布下沿：不撑高弹窗，也因 `pointer-events: none` 不吞掉画布点击——`showRefresh` 为真时「点图换一张」的作用区正是这张图。

主题由 core 的 `ThemeController` 写到**本包弹窗根节点**的 `data-bs-theme`——不写 `<html>`，同页同时挂点选／滑动／图像多个实例时才不会互相覆盖页面级主题：显式 `light` / `dark` 直接落盘；`auto` 用 `matchMedia('(prefers-color-scheme: dark)')` 解析成 `light` / `dark` 后再写入，并监听系统偏好变化。Bootstrap 内核只识别 `light` / `dark`，所以 `auto` 在 JS 层解析，组件不复制任何暗色令牌。所有颜色取自 `--bs-*` 设计令牌。

## 交互与无障碍

- **填满即自动提交**：`char_count` 已知时，`input` 里长度一到就直接 `ctx.commit()`，不必再按「确定」——实测第 1/2/3 位不发请求，第 4 位落下即拿到令牌。此时提交按钮被加 `.d-none` 藏掉，与点选／滑动包「最后一次交互即提交」保持一致。
- **输入法合成期间绝不提交**：拼音等 IME 在候选确认前就会逐键派发 `input`，那串半截文本必然判错、白废一轮。`compositionstart` 起锁、`compositionend` 解锁并补判一次长度——实测合成中即使已凑满 4 位也没有发请求，合成结束后才提交。
- **手动入口保留**：回车（`preventDefault`，不会顺带提交宿主表单）任何时候都能提前提交；`char_count` 缺省或 `0` 时「确定」按钮恢复显示，作为唯一出口——实测该轮输入满 4 位仍不发请求，点按钮才通过。
- **空输入本地拦截**：`trim` 后为空时（按回车或点按钮）只把提示条切成 `emptyText`、给输入框加 `is-invalid` 并重新聚焦，**不发任何请求**（实测：挑战 id 不变）。
- **限长跟随字符数**：`char_count > 0` 时写 `maxlength`，并把提示同步到输入框的 `aria-label`；缺省或 `0` 则不限长。
- **输入自动清理**：`autocomplete` / `autocapitalize` / `autocorrect` 全关、`spellcheck` 关闭、`enterkeyhint="done"`，避免移动端自动首字母大写把答案改坏。
- **失败反馈**：模态内容盒抖动（500ms）、红色反馈条停留 3000ms 后淡出、输入框标 `is-invalid`，1200ms 后自动换一张新图并清空输入。
- **通过反馈**：绿色反馈条 + 触发器切到 `btn-success` / 「✓ 验证成功」，2000ms 后自动关闭弹窗，遮罩与 `body` 状态随之清理。
- **焦点管理**：出图完成后自动聚焦输入框；Bootstrap Modal 负责 `role="dialog"` / `aria-modal` / 焦点陷阱 / ESC 关闭；错误条 `role="alert"`、成功条与提示条 `role="status"`。
- **无 innerHTML**：弹窗全部用 DOM API 构建，文案走 `textContent`，后端下发的 `hint` / `message` 不会被当 HTML 解析。

## 演示页

`npm run html` 把演示页构建到 `html/index.html`，`npm run dev` 起在 http://localhost:5173/，**不需要真实后端**：

- [`src/demo/mock-backend.ts`](src/demo/mock-backend.ts) 实现 `Transport`，在浏览器内按后端同一口径模拟生成与检验：200×60 画布、4 个字符、120ms 网络延迟、最多保留 5 个挑战；dual 首次通过签发一次性令牌并立即作废答案，令牌用过即毁；`backend_only` 不签发令牌，凭会话已验证状态幂等放行。`peek(challengeId)` 只给演示脚本读答案用。
- [`src/demo/mock-images.ts`](src/demo/mock-images.ts) 用 canvas 程序化生成渐变底、噪点、贝塞尔干扰线与带旋转/描边的字符，**不引入任何第三方素材或字体**。

演示页只从 Bootstrap 引入全量 CSS 与 `collapse`（导航折叠），Modal 由组件自身从 `bootstrap/js/dist/modal` 引入，避免重复注册 `data-bs-dismiss` 委托监听、造成双实例。

页面控件：验证模式（dual/backend_only）、主题（auto/light/dark）两个下拉，重新初始化 / 刷新 / 重置 / 二次验证四个按钮，一个模拟登录表单，以及实时事件日志与状态 JSON 面板。页面底部「接入方式」同时给出模块引入与直接引入构建产物（`<link>` + `<script>`）两种示例。

> 演示后端只为跑通交互，**不是安全实现**：答案就在浏览器内存里。生产环境必须接真实后端。

## 目录结构

```
src/
├── captcha/                   组件本体（按职责拆分）
│   ├── image-captcha.ts       图像适配器（CanvasAdapter 子类）+ 门面 hooks + ImageCaptcha 门面
│   ├── index.ts               公共导出 + 页面级默认实例 imageCaptcha + installGlobal
│   ├── core/                  options.ts（本包自有选项）/ selectors.ts（DOM 契约；其余能力直接从 xq-captcha-core 导入）
│   ├── image/                 code-input.ts（输入框取值、绑定与无效态）
│   └── ui/                    template.ts（弹窗骨架 spec + 舞台/输入行/提示条）
├── ts/index.ts                组件库入口（unbuild + esbuild 共用，挂全局实例）
├── demo/                      mock-backend / mock-images（仅演示页）
├── main.ts                    演示页入口
├── index.html                 演示页 HTML
├── partials/                  公共片段（header.html / footer.html，xq-include）
├── public/                    xq-cp-dep 自动从 node_modules 拷贝的依赖（忽略提交）
├── vite.config.mjs            演示页构建配置（root=src/，outDir ../html/）
├── vite-env.d.ts              Vite 客户端类型
└── styles/                    SCSS
    ├── index.scss             组件样式入口（不含演示页样式）
    ├── _trigger.scss          .xq-captcha 触发按钮与呼吸点
    ├── _modal.scss            模态框尺寸、footer 与失败抖动
    ├── _stage.scss            画布 / 反馈条 / 加载遮罩的交互态
    └── demo.scss              演示页布局
build.config.ts                unbuild 配置（ESM / CJS / d.ts，Bootstrap 列为 external）
dist/                          组件库产物：index.mjs / index.cjs / index.d.ts
                               js/xq-image-captcha[.min].js、css/xq-image-captcha[.min].css
html/                          演示页产物（npm run html，不发布）
```

## 共享核心 xq-captcha-core

请求传输、响应解析、令牌缓存、轮次状态机、UI 外壳（弹窗 / 反馈条 / 触发器 / 加载遮罩 / 画布几何 / 表单守卫）与门面编排都在独立包 [`xq-captcha-core`](https://github.com/xqkeji/xq-captcha-core) 里，由点选／滑动／图像三个包共同依赖，避免多处重复维护导致行为漂移。本包只剩字符输入特有的东西：

- `ImageAdapter extends CanvasAdapter`（core 的可选画布基类，本身仍是 `CaptchaAdapter`）：`buildModal`（把弹窗骨架 spec 交给 core 的 `buildModalShell`）、`render`、`collectAnswer`、`reset` 四个必选方法，外加 `attach` / `detach` / `prepareRefresh` / `markFailures` / `onShown` 里本包需要的覆盖。背景图的渲染仪式（尺寸回落 → resize → 解码 → 显形 → 测量 → 落笔）走基类的 `paintBackground()`，画完由 `markReady()` 放行作答并聚焦输入框，本包不再直写内核状态。
- `CodeInput`（[`src/captcha/image/code-input.ts`](src/captcha/image/code-input.ts)）：输入框与提交按钮的取值、限长、回车、无效态与聚焦。
- `HOOKS: CaptchaHooks`：日志前缀、`type`、默认选项、弹窗外壳选择器与类名、加载遮罩结构、触发器选择器与状态类名。
- 作答完成只能调 `ctx.commit()`：内核负责取答案、挂本轮 `challenge_id`、走状态机并发校验请求，适配器没有直接提交或写令牌的通道。**输入为空时 `collectAnswer()` 返回 `null`**，内核在 `submitting()` 之前就放弃本轮，避免非法状态迁移；本地提示由 `CodeInput` 自己给。

公开 API 与后端协议在同族三个包之间保持一致口径。

- **发布顺序**：先发 `xq-captcha-core`，再发本包；都用 OIDC Trusted Publishing，打 `v*` tag 触发 `.github/workflows/npm-publish.yml`。
- **本地开发**：`npm install` 后若 core 用 `file:` 链接，Vite 的 `xq-cp-dep` 插件无法对 symlink 建链（EPERM）。本地验证时把 `node_modules/xq-captcha-core` 换成真实目录拷贝即可；正式发布走 npm 版本依赖，无此问题。
- **回归测试**：core 自带 `npm test`（node:test，覆盖轮次状态机、响应判定优先级、选项合并、transport、载荷、门面编排生命周期、输入闸门、画布渲染仪式、表单守卫等）。

同页同时使用点选／滑动／图像包时，三个弹窗各有独立 id（`#xq-captcha-modal` / `#xq-slide-captcha-modal` / `#xq-image-captcha-modal`），弹窗内查询限定在各自作用域，令牌输入框限定在各自表单，`data-bs-theme` 只写自己的弹窗，互不干扰。

## 构建说明

`npm run build` 依次执行 unbuild（ESM/CJS/d.ts，`bootstrap` 与 `bootstrap/js/dist/modal` 列为 external）、esbuild（浏览器 IIFE JS，允许内联 Bootstrap Modal 与 xq-captcha-core）、uglify-js（压缩 JS）、sass（组件 CSS，基于 Bootstrap 设计令牌、只补充布局规则）、clean-css（压缩 CSS）与 xq-banner（版权头）。`npm run html` 单独用 Vite 构建演示页到 `html/`，两者互不覆盖。

ESM/CJS 使用 `import Modal from 'bootstrap/js/dist/modal'`，需要宿主解析 `bootstrap` 依赖（安装本包时会自动安装）；IIFE 产物已把 Modal 逻辑打进单个 JS 文件，`<script>` 引入即可用；样式仍按上文先加载 Bootstrap CSS。

**`window.xqImageCaptcha` 不是可选的**：esbuild `--bundle` 产 IIFE 时会丢弃顶层 export，`<script>` 用法拿不到模块导出，只能靠这个全局。改名时同步改 `src/ts/index.ts` 里的全局名与本文档。

新增演示页面：在 `src/` 下建 HTML，再到 `src/vite.config.mjs` 的 `rollupOptions.input` 增加一条入口。公共片段用 `<xq-include file="/partials/header.html"></xq-include>` 复用。`src/public/` 由 `vite-plugin-xq-cp-dep` 自动维护，不要手改。

## 素材与字体

本包仓库**不含任何二进制素材**：没有字体文件、图片文件或图标文件。

- 演示页的字符图由 [`src/demo/mock-images.ts`](src/demo/mock-images.ts) 用 canvas 现场程序化绘制（系统字体 + 手绘干扰线），仅供演示。
- 弹窗按钮使用 Bootstrap 原生外观：关闭按钮是 `.btn-close`，刷新按钮是 `.btn` + 文本箭头 `↻`，不使用任何第三方图标库。
- 生产环境的字符图与字体应由后端模块 [`xqkeji/xq-app-admin`](https://github.com/xqkeji/xq-app-admin) 提供，授权说明见其 README「素材与字体」一节。
- 运行时依赖：`bootstrap`（MIT，Modal 组件与样式）、`xq-captcha-core`（AGPL-3.0-only，共享核心）与演示页入口用到的 `xq-util`（AGPL-3.0-only）；组件自身逻辑只用浏览器原生 API。

## 许可

双许可，见 [LICENSE](LICENSE)：AGPL-3.0-only **或** xqkeji 商业许可（`LicenseRef-xqkeji-commercial`），由使用者二选一。本 Composer 包的 `composer.json` 按 `AGPL-3.0-only` 声明，即 Packagist 分发的是 AGPL 这一支；要闭源使用请取商业许可。

## 产物来源

`src/` 是 npm 包 [`xq-image-captcha`](https://www.npmjs.com/package/xq-image-captcha) 的 `dist/` 浏览器产物镜像（js + css，逐字节一致），
由 `xq-image-captcha` 仓库的 `.githooks/pre-push` 在推 `v*` 标签时自动同步并推到本仓库 `main`——只推 commit、不打标签，
所以发 npm 版时不需要手工拷贝。本包的版本仍由人工 `git tag` 开闸（Packagist 认 tag 出新版，同步 commit 只推进 `dev-main`）。

