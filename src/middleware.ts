import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// 请求拦截中间件
export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  
  console.log('🛡️ Middleware 拦截:', pathname + search);

  // NextResponse.next() 放行
  // NextResponse.redirect(new URL(url, request.url)) 重定向
  // new NextResponse('Access Denied', { status: 403 })
  return NextResponse.next();
}


export const config = {
  matcher: [
    // 过滤静态资源和favicon.ico
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};