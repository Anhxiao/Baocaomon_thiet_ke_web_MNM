const API_URL = "http://localhost:8080/api/hello";

document.getElementById("testApi").addEventListener("click", async () => {
    const result = document.getElementById("result");

    result.textContent = "Đang kết nối...";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const data = await response.json();
        result.textContent = data.message;
    } catch (error) {
        result.textContent = "Lỗi kết nối: " + error.message;
    }
});
