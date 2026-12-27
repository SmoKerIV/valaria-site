import { SITE } from './site'

const RELEASES = 'https://github.com/SmoKerIV/valaria-site/releases/latest'

/**
 * Every download comes from the latest release of this repository. The site's own address counts it first and
 * then sends the visitor there: see /get/ in deploy/nginx.conf, which lists these names too.
 */
const file = (name: string) => `${SITE.url}/get/${name}`

export const RELEASE_PAGE = RELEASES

export const LICENCES = `${RELEASES}/download/LICENSES.txt`

export const GAME_VERSION = '0.9.10-demo'

export const DOWNLOADS = {
  windows: file('Valaria-windows.zip'),
  mac: file('Valaria-mac.zip'),
  linux: file('Valaria-linux.zip'),
  linuxArm: file('Valaria-linux-arm64.zip'),
  appImage: file('Valaria-linux-x86_64.AppImage'),
} as const

export const MAIN_DOWNLOADS = [
  { label: 'Windows', url: DOWNLOADS.windows },
  { label: 'Mac', url: DOWNLOADS.mac },
  { label: 'Linux', url: DOWNLOADS.linux },
] as const

export const LINUX_PACKAGES = [
  {
    systems: 'Ubuntu, Debian, Mint',
    files: [
      {
        label: '.deb',
        url: file('Valaria-linux-amd64.deb'),
      },
      {
        label: '.deb for ARM',
        url: file('Valaria-linux-arm64.deb'),
      },
    ],
  },
  {
    systems: 'Fedora, openSUSE',
    files: [
      {
        label: '.rpm',
        url: file('Valaria-linux-x86_64.rpm'),
      },
      {
        label: '.rpm for ARM',
        url: file('Valaria-linux-aarch64.rpm'),
      },
    ],
  },
  {
    systems: 'Arch, Manjaro, CachyOS',
    files: [
      {
        label: '.pkg.tar.zst',
        url: file('Valaria-linux-arch.pkg.tar.zst'),
      },
    ],
  },
] as const
