import Navbar from "@/components/layout/Navbar";

export default function AppLayout({ children }) {
  return <>
    <Navbar />
    {children}
  </>;
}
