"use client"

import { useRouter } from "next/navigation";
import Navbar from "../app/Navbar/page";
import BodyHome from "../app/guest/page";
export default function Layout() {
  const router = useRouter();
  const Token = localStorage.getItem("token");
  if (Token) {
    router.push("/home");
  }
  return (
    <BodyHome />
  );
}
