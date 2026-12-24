/** Every download comes from the latest release of this repository. The file names stay the same in every release. */
const RELEASES = 'https://github.com/SmoKerIV/valaria-site/releases/latest'

const file = (name: string) => `${RELEASES}/download/${name}`

export const RELEASE_PAGE = RELEASES

export const GAME_VERSION = '0.9.4'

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
