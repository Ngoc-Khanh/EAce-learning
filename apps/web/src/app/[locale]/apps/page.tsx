import { Loading } from '@/src/components/shared/loading'
import { APPS_ROUTE } from '@/src/lib/consts/routes'
import { Link } from '@/src/lib/i18n'

const Apps = async () => {
  return (
    <div className="flex min-h-screen flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Loading type="area" />
        <div className="mt-10 text-center">
          <Link href={APPS_ROUTE}>🚀</Link>
        </div>
      </div>
    </div>
  )
}

export default Apps
