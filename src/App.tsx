import Navbar from "./components/Navbar";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="pt-16 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto py-10 px-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Workshop 6.2 – Navigation Bar แบบ Responsive
          </h1>
          <p className="text-gray-700">
            ตัวอย่าง Navbar ที่ปรับเปลี่ยนรูปแบบอัตโนมัติตามขนาดหน้าจอ
          </p>
        </div>
      </main>
    </>
  );
}
