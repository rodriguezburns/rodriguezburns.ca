import Layout, { AsciiName } from "@/components/Layout";
import { ExtButton } from "@/components/Buttons";

export default function Home() {
  return (
    <Layout
      notitle
      title="home"
      path=""
      filename="index"
      description="This is my personal website!"
    >
      <AsciiName />
      <span className="cr-a11y-desc">hello, my name is christian!</span>
      <p>
        Welcome to my little corner of the Internet! I&apos;m currently pursuing
        a Bachelor&apos;s of Applied Science in Computer Engineering at
        Queen&apos;s University at Kingston, Ontario.
      </p>
      <p>Here are some other places I exist on the Internet:</p>
      <ExtButton
        href="https://tech.lgbt/@sgertuuiop"
        title="Mastodon (tech.lgbt)"
        rel="me"
        icon="brand-mastodon"
      />
      <ExtButton
        href="https://flickr.com/photos/204618511@N02"
        title="Flickr"
        icon="brand-flickr"
      />
      <ExtButton
        href="https://bsky.app/profile/sgertuuiop.neocities.org"
        title="Bluesky †"
        icon="brand-bluesky"
      />
      <ExtButton
        href="https://codeberg.org/rodriguezburns"
        title="Codeberg"
        icon="brand-git"
      />
      <p className="cr-footnote">
        † I don&apos;t really use Bluesky. But I have an account!
      </p>
    </Layout>
  );
}
