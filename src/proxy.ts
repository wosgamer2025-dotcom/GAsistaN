import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/auth/login",
  },
});

export const config = {
  // auth, api, static dosyalar ve resimler haricindeki tüm rotaları koru
  matcher: ["/((?!auth|api|_next/static|_next/image|favicon.ico|manifest.json|icon.*|.*\\.svg|.*\\.png).*)"],
};