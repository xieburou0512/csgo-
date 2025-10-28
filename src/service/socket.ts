import io from "socket.io-client";

// 请将 "http://localhost:3000" 替换为您的后端服务器地址
// const URL = process.env.NODE_ENV === "production" ? undefined : "http://localhost:3000";
const URL = "/?page=ws"
export const socket = io(URL, {
  autoConnect: true, 
  // transports: ['websocket'], // 暂时注释掉这一行来进行测试
});

// 您可以在这里添加一些基本的事件监听器
socket.on("connect", () => {
});

socket.on("disconnect", () => {
}); 