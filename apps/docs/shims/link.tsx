"use client"

import * as React from "react"

import { withBase } from "./navigation-path"

type LinkProps = React.ComponentProps<"a">

/** Site link: a plain anchor with the base path added to root-relative hrefs. */
const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(function Link({ href, ...rest }, ref) {
  return <a ref={ref} href={href ? withBase(href) : href} {...rest} />
})

export default Link
