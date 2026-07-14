import apiClient from "./apiClient";

export async function uploadImage(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await apiClient.post("/Upload/image", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data.data;
}