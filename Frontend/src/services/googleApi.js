const connectGoogle = () => {
  window.location.href =
    `${import.meta.env.VITE_API_URL}/google/connect`;
};

export { connectGoogle };