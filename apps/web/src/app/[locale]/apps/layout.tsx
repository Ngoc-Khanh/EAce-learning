import { Header, HeaderWrapper } from '@/src/components/layouts/apps/header'
import { AppContextProvider } from '@/src/components/layouts/apps/providers'

export default function AppsLayout({
  children,
}: LayoutProps<'/[locale]/apps'>) {
  return (
    <AppContextProvider>
      <HeaderWrapper>
        <Header />
      </HeaderWrapper>
      {children}
    </AppContextProvider>
  )
}
