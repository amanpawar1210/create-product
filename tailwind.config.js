/** @type {import('tailwindcss').Config} */
// export default {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
    theme: {
      extend: {
        colors: {
          primary: {
            sidebar: "#0B1F33",
            sidebarHover: "#142B45",
            accent: "#00A3AD",
            background: "#F4F7FA",
            border: "#E5E7EB",
          },
        },
      },
    },
  plugins: [],
};

