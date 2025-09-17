import { Author, AuthorText } from "@/public/appConfig"
import Link from "next/link"

const MainAuthor = () => {
  return (
    <div className='author-content'>
      <div className='author'>
        <Link href='/'>
          {Author}
        </Link>
      </div>
      <div className='author-text'>
        {AuthorText}
      </div>
    </div>
  )
}

export default MainAuthor