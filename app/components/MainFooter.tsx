import { SocialUrl, Records, BlogAuthor } from "@/public/appConfig"
import Link from 'next/link'

const MainFooter = () => {
  return (
    <div className='footer-content'>
      <div>
        {
          SocialUrl.map((item, index) => (
            <Link
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.name}{' / '}
            </Link>
          ))
        }
      </div>
      <div>
        {
          Records.map((item, index) => (
            <Link
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.name}
            </Link>
          ))
        }
      </div>
      <div>© {new Date().getFullYear()} {BlogAuthor}. All rights reserved.</div>
    </div>
  )
}

export default MainFooter