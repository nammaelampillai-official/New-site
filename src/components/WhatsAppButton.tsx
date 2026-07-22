import Link from "next/link";

export default function WhatsAppButton() {
  return (
    <Link
      href="https://wa.me/919489722183" // Replace with actual number later
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 group flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] transition-all hover:scale-110"
    >
      <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-[#25D366]"></div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 text-white relative z-10"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.666.598 1.216.786 1.391.872.173.086.275.072.376-.043.101-.115.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564c.173.087.289.129.332.202.043.073.043.423-.101.828z" />
        <path d="M19.498 4.499a10.457 10.457 0 0 0-7.467-3.094C6.262 1.405 1.572 6.096 1.572 11.867c0 1.954.512 3.844 1.488 5.518l-1.56 5.698 5.827-1.528c1.611.884 3.429 1.35 5.297 1.351h.005c5.766 0 10.458-4.69 10.46-10.459a10.455 10.455 0 0 0-3.591-7.948zm-7.467 16.516h-.004a8.552 8.552 0 0 1-4.402-1.209l-.316-.188-3.272.858.874-3.19-.206-.328A8.539 8.539 0 0 1 3.468 11.868c0-4.717 3.839-8.557 8.564-8.557a8.535 8.535 0 0 1 6.052 2.508 8.541 8.541 0 0 1 2.503 6.049c-.001 4.717-3.839 8.558-8.556 8.558z" />
      </svg>
      {/* Tooltip */}
      <span className="absolute right-16 px-4 py-2 bg-white text-black font-sans text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg">
        Chat with us
      </span>
    </Link>
  );
}
