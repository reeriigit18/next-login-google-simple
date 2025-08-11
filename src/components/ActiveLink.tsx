import { useRouter } from 'next/router'
import { Link } from '@mui/material' // ใช้ Link ของ MUI สำหรับการจัดการการเชื่อมโยง
import React from 'react'

function ActiveLink({ children, href }: { children: React.ReactNode, href: string }) {
  const router = useRouter()

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    router.push(href) // ใช้ router.push สำหรับการเปลี่ยนเส้นทาง
  }

  // ใช้ sx prop จาก MUI สำหรับการจัดการสไตล์
  const isActive = router.asPath === href
  const style = {
    marginRight: 10,
    color: isActive ? 'red' : 'black',
    textDecoration: 'none', // ป้องกันการใส่ขีดเส้นใต้
  }

  return (
    <Link 
      href={href} 
      onClick={handleClick} 
      sx={style} // ใช้ sx prop จาก MUI
    >
      {children}
    </Link>
  )
}

export default ActiveLink
