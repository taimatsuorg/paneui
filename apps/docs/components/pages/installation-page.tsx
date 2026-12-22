"use client"

import { T } from "@/lib/site-locale"

import { LocalizedText } from "@/components/docs/localized"
import { Code, GuidePage, GuideStep, TextLink } from "@/components/docs/guide-page"
import { InstallCommand } from "@/components/docs/install-command"
import { REGISTRY_NAME } from "@/lib/site-constants"
import { StaticCode } from "@/components/site/static-code"
import { SiteRoot, type SiteProps } from "@/components/site/site-root"
import type { DocNav } from "@/lib/doc-types"
import { Alert, AlertContent, AlertDescription, AlertIcon, AlertTitle } from "@paneui/ui/components/alert"

export type InstallationData = { nav: DocNav; code: { config: string; usage: string } }

export default function InstallationPage({ site, data }: { site: SiteProps; data: InstallationData }) {
  return (
    <SiteRoot {...site}>
    <GuidePage
      href="/docs/installation"
      nav={data.nav}
      lede={{ en: "Install the theme, then add components.", zh: "安装主题，再添加组件。" }}
    >
      {/* A note in the reading column: it keeps the prose measure, the steps below keep the full width for code. */}
      <Alert variant="info" id="requirements" className="max-w-xl scroll-mt-20">
        <AlertIcon />
        <AlertContent>
          <AlertTitle><LocalizedText text="Requirements" /></AlertTitle>
          <AlertDescription>
            <T
              en={
                <>
                  A React project with Tailwind CSS 4 and shadcn initialised with the base-nova style. Run{" "}
                  <Code>shadcn init</Code> first if you have no components.json yet. To start a new app from a template, see{" "}
                  <TextLink href="/docs/cli#templates">Templates in one command</TextLink>.
                </>
              }
              zh={
                <>
                  一个使用 Tailwind CSS 4 的 React 项目，并已用 base-nova 样式初始化 shadcn。如果还没有 components.json，请先运行{" "}
                  <Code>shadcn init</Code>。想用模板新建应用，见{" "}
                  <TextLink href="/docs/cli#templates">一条命令创建模板</TextLink>。
                </>
              }
            />
          </AlertDescription>
        </AlertContent>
      </Alert>

      <GuideStep as="h2" n={1} id="add-the-registry" title="Add the registry">
        <p className="text-muted-foreground">
          <T en="Add the namespace to your components.json." zh="把命名空间添加到你的 components.json。" />
        </p>
        <StaticCode html={data.code.config} filename="components.json" language="json" />
      </GuideStep>

      <GuideStep as="h2" n={2} id="install-the-theme" title="Install the theme">
        <p className="text-muted-foreground">
          <T
            en="Every component reads the theme's tokens, so install it first. Icons come from lucide-react with each component."
            zh="每个组件都会读取主题的变量，所以请先安装主题。图标由各组件依赖的 lucide-react 提供。"
          />
        </p>
        <InstallCommand args={`add @${REGISTRY_NAME}/theme`} />
        <p className="text-muted-foreground">
          <T
            en={
              <>
                See <TextLink href="/docs/styling">Styling</TextLink> for the color, shadow, radius, and typography tokens that shape every component.
              </>
            }
            zh={
              <>
                关于颜色、阴影、圆角与排版变量及适用组件，见 <TextLink href="/docs/styling">样式与变量</TextLink>。
              </>
            }
          />
        </p>
      </GuideStep>

      <GuideStep as="h2" n={3} id="add-components" title="Add components">
        <InstallCommand args={`add @${REGISTRY_NAME}/button @${REGISTRY_NAME}/prompt-bar`} />
        <p className="text-muted-foreground">
          <T
            en="The CLI also installs the components and npm packages each item depends on. Everything lands in your project as source, so edit it as you need."
            zh="CLI 还会安装每个条目所依赖的组件和 npm 包。所有内容都以源码形式进入你的项目，可按需修改。"
          />
        </p>
        <p className="text-muted-foreground">
          <T
            en="Every example also has a numbered install command: the default preview is `-1`, followed by `-2`, `-3` and so on in page order. For example, `button-2` installs the Button variants demo."
            zh="每个示例也提供带数字后缀的安装命令：默认示例为 `-1`，其余按页面顺序为 `-2`、`-3` 等。例如，`button-2` 安装 Button 样式示例。"
          />
        </p>
      </GuideStep>

      <GuideStep as="h2" n={4} id="use-them" title="Use them">
        <p className="text-muted-foreground">
          <T
            en="Import from the path your components.json aliases point to. Every component page lists its parts and props under API Reference."
            zh="从你的 components.json 别名指向的路径导入。每个组件页面都会在 API 参考下列出它的各个部分和属性。"
          />
        </p>
        <StaticCode html={data.code.usage} filename="save.tsx" language="tsx" />
        <p className="text-muted-foreground">
          <T
            en={
              <>
                For other commands, see <TextLink href="/docs/cli">CLI &amp; registry</TextLink>.
              </>
            }
            zh={
              <>
                其他命令见 <TextLink href="/docs/cli">CLI 与组件库</TextLink>。
              </>
            }
          />
        </p>
      </GuideStep>
    </GuidePage>
    </SiteRoot>
  )
}
