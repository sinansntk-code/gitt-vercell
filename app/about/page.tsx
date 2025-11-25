export default function About() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-md max-w-2xl w-full">
        <h1 className="text-3xl font-bold mb-4 text-center">About Us</h1>
        <p className="text-gray-700 leading-relaxed mb-4">
          Welcome to our website! We are committed to providing the best services and creating 
          meaningful digital experiences. Our goal is to deliver high-quality products that help 
          users achieve more.
        </p>
        <p className="text-gray-700 leading-relaxed">
          This simple About page is built using React and styled with Tailwind CSS. You can easily 
          customize this section with your own content, mission, and vision statements.
        </p>
      </div>
    </div>
  );
}