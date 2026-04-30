# API 测试服务器

## 启动方式

### 1. 安装服务器依赖
在项目根目录下创建一个 server 文件夹，然后安装依赖：

```bash
mkdir -p server
mv server-package.json server/package.json
cd server
npm install
```

### 2. 启动服务器
```bash
cd server
npm start
```

或者直接从根目录运行：
```bash
node server.js
```

## 可用的 API 接口

- `GET http://localhost:3000/api/data` - 发送 GET 请求
- `POST http://localhost:3000/api/data` - 发送 POST 请求
- `PUT http://localhost:3000/api/data` - 发送 PUT 请求
- `DELETE http://localhost:3000/api/data` - 发送 DELETE 请求
- `GET http://localhost:3000/api/slow?delay=2000` - 慢请求（延迟 2 秒）

## 前端测试

前端已经集成了 axios，可以通过页面上的按钮发送请求到这个服务器。
