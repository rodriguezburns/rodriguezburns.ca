import React, { FC } from "react";
import Head from "next/head";
import Link from "next/link";
import { GifBadgeButton } from "@/components/Buttons";

type props = {
  title?: string;
  path?: string;
  filename?: string;
  code?: string;
  description?: string;
  noheader?: boolean;
  nofooter?: boolean;
  notitle?: boolean;
  children?: React.ReactElement[];
};

const Layout: FC<props> = ({
  title,
  path,
  filename,
  description,
  noheader,
  nofooter,
  notitle,
  children,
}) => {
  return (
    <>
      <Head>
        <title>{`${title ? title : "Untitled page"} // rodriguezburns`}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/assets/favicon.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rodriguezburns.ca/" />
        <meta
          property="og:title"
          content={`${title ? title : "Untitled page"} // rodriguezburns`}
        />
        <meta
          property="og:description"
          content={description ? description : "This page has no description."}
        />
        <meta
          property="og:image"
          content="https://rodriguezburns.ca/assets/og.png"
        />
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://rodriguezburns.ca/" />
        <meta
          property="twitter:title"
          content={`${title ? title : "Untitled page"} // rodriguezburns`}
        />
        <meta
          property="twitter:description"
          content={description ? description : "This page has no description."}
        />
        <meta
          property="twitter:image"
          content="https://rodriguezburns.ca/assets/og.png"
        />
        <meta name="fediverse:creator" content="@sgertuuiop@tech.lgbt" />
      </Head>
      <div className="cr-body">
        <div className="cr-root">
          <div className="cr-titlebar" aria-hidden>
            <span className="cr-window-controls">
              <i className="ti ti-circle-filled cr-red-window" />{" "}
              <i className="ti ti-circle-filled cr-yellow-window" />{" "}
              <i className="ti ti-circle-filled cr-green-window" />
            </span>
            <span className="cr-window-hint">⌥⌘1</span> rodriguezburns.ca
          </div>
          <div className="cr-wrapper">
            <main>
              {noheader ? null : (
                <Header
                  title={title ? title : "Untitled page"}
                  path={path}
                  filename={filename ? filename : "untitled"}
                  notitle={notitle}
                />
              )}
              {children ? (
                children
              ) : (
                <p className="cr-disabled">There&apos;s nothing here.</p>
              )}
            </main>
            {nofooter ? null : <Footer />}
          </div>
        </div>
      </div>
    </>
  );
};

const Header: FC<props> = ({ title, path, filename, notitle }) => {
  return (
    <header role="banner" className="cr-header">
      <span className="cr-header" aria-hidden>
        <Link href="/" className="cr-header-link">
          <b>rodriguezburns</b>
        </Link>{" "}
        [ <span className="cr-foreground">~{path}</span> ]%{" "}
        <span className="cr-foreground">
          glow &quot;{filename ? filename : "untitled"}.md&quot;
        </span>
        <br />
      </span>
      {notitle ? <></> : <h1 className="cr-page-title-header">{title}</h1>}
    </header>
  );
};

const ErrorHeader: FC<props> = ({ code }) => {
  return (
    <header role="banner" className="cr-header">
      <span className="cr-header">
        <span className="cr-red">
          <b>{code}</b>
        </span>{" "}
        <Link href="/" className="cr-header-link cr-red">
          <b>rodriguezburns</b>
        </Link>{" "}
        [ <span className="cr-foreground">~</span> ]%
      </span>
    </header>
  );
};

const GifBadgeBar = () => {
  return (
    <div className="cr-badge-bar">
      <GifBadgeButton
        href="https://rodriguezburns.ca"
        title="it's me :)"
        src="/assets/badges/rodriguezburns.gif"
      />
      <GifBadgeButton
        href="https://en.wikipedia.org/wiki/Pronoun"
        title="I use he/him pronouns!"
        src="/assets/badges/hehim.png"
      />
      <GifBadgeButton
        href="https://canada.ca"
        title="I am Canadian! Je suis canadien!"
        src="/assets/badges/canadian.gif"
      />
      <GifBadgeButton
        href="https://deltarune.com"
        title="gay!"
        src="/assets/badges/rainbow.gif"
      />
      <GifBadgeButton
        href="https://tech.lgbt/@sgertuuiop"
        title="I'm on Mastodon!"
        src="/assets/badges/mastodon-flat.png"
      />
      <GifBadgeButton
        href="/copyright"
        title="some rights reserved!"
        src="/assets/badges/creativecommons.png"
      />
      <GifBadgeButton
        href="https://www.w3.org/WAI/WCAG2AA-Conformance"
        title="this website is accessible!"
        src="/assets/badges/wcag-new.png"
      />
      <GifBadgeButton
        href="https://apple.com/ca"
        title="my computer was Designed by Apple in California!"
        src="/assets/badges/macmade-wht.gif"
      />
      <GifBadgeButton
        href="https://queensu.ca"
        title="cha gheill!"
        src="/assets/badges/queensu.png"
      />
      <span className="cr-stretch" />
    </div>
  );
};

const Footer = () => {
  return (
    <footer role="contentinfo" id="footer" className="cr-footer">
      <div className="cr-horizontal-rule"> ***</div>
      <GifBadgeBar />
      <p className="cr-footnote">
        <abbr title="Creative Commons Attribution-NoDerivatives">CC BY-ND</abbr>{" "}
        •{" "}
        <Link href="/a11y" className="cr-footer-link">
          Accessibility statement
        </Link>{" "}
        ·{" "}
        <Link href="/pgp" className="cr-footer-link">
          PGP: D6A3 3E73 C49D 8FB4
        </Link>
      </p>
      <p className="cr-footnote">
        Copyright <span aria-hidden>(C)</span> 2023-2026 Christian
        Rodríguez-Burns.{" "}
        <Link
          title="Creative Commons Attribution-NoDerivatives 4.0 International"
          href="/copyright"
          rel="license"
          className="cr-footer-link"
        >
          Some rights reserved.
        </Link>
        <br />
      </p>
      <p className="cr-footnote">
        Made with{" "}
        <span className="cr-rainbow" aria-hidden>
          &lt;3
        </span>
        <span className="cr-a11y-desc">love</span> using{" "}
        <a
          className="cr-link-external cr-footer-link"
          href="https://nextjs.org/"
        >
          Next.js
        </a>{" "}
      </p>
    </footer>
  );
};

const AsciiName = () => {
  return (
    <>
      {/* prettier-ignore */}
      <div className="cr-code-name-container"><pre className="cr-code-name" aria-hidden>                                      .       .x+=:.        s       .<br />
        &#8203;            .uef^&quot;                   @88&gt;    z`    ^%      :8      @88&gt;<br />
        &#8203;          :d88E          .u    .     %8P        .   &lt;k    .88      %8P                  u.    u.<br />
        &#8203;      .   `888E        .d88B :@8c     .       .@8Ned8&quot;   :888ooo    .          u      x@88k u@88c.<br />
        &#8203; .udR88N   888E .z8k  =&quot;8888f8888r  .@88u   .@^%8888&quot;  -*8888888  .@88u     us888u.  ^&quot;8888&quot;&quot;8888&quot;<br />
        &#8203;&lt;888&apos;888k  888E~?888L   4888&gt;&apos;88&quot;  &apos;&apos;888E` x88:  `)8b.   8888    &apos;&apos;888E` .@88 &quot;8888&quot;   8888  888R<br />
        &#8203;9888 &apos;Y&quot;   888E  888E   4888&gt; &apos;      888E  8888N=*8888   8888      888E  9888  9888    8888  888R<br />
        &#8203;9888       888E  888E   4888&gt;        888E   %8&quot;    R88   8888      888E  9888  9888    8888  888R<br />
        &#8203;9888       888E  888E  .d888L .+     888E    @8Wou 9%   .8888Lu=   888E  9888  9888    8888  888R<br />
        &#8203;?8888u../  888E  888E  ^&quot;8888*&quot;      888&  .888888P`    ^%888*     888&  9888  9888   &quot;*88*&quot; 8888&quot;<br />
        &#8203; &quot;8888P&apos;  m888N= 888&gt;     &quot;Y&quot;        R888&quot; `   ^&quot;F        &apos;Y&quot;      R888&quot; &quot;888*&quot;&quot;888&quot;    &quot;&quot;   &apos;Y&quot;<br />
        &#8203;   &quot;P&apos;     `Y&quot;   888                  &quot;&quot;                            &quot;&quot;    ^Y&quot;   ^Y&apos;<br />
        &#8203;                J88&quot;   is my name<br />
        &#8203;                @%<br />
        &#8203;              :&quot;</pre></div>
    </>
  );
};

export default Layout;
export { Header, ErrorHeader, Footer, AsciiName };
