# array-to-md-table

一个 TypeScript 库，用于将 JavaScript 数组转换为格式化的 Markdown 表格。

## 功能特性

- 将二维数组转换为 Markdown 表格
- 将对象数组转换为 Markdown 表格
- 支持自定义表头
- 自动计算列宽
- 支持文本截断和省略号
- 使用 Prettier 进行表格格式化
- 零依赖

## 安装

```bash
npm install array-to-md-table
# 或
yarn add array-to-md-table
# 或
pnpm add array-to-md-table
```

## 使用方法

### 基本数组转换

```typescript
import { arrayToMarkdownTable } from "array-to-md-table";

const data = [
  ["Name", "Age", "City"],
  ["Alice", 25, "New York"],
  ["Bob", 30, "London"],
  ["Charlie", 35, "Tokyo"],
];

const table = await arrayToMarkdownTable(data);
console.log(table);
```

输出:

```
Name    | Age | City
Alice   | 25  | New York
Bob     | 30  | London
Charlie | 35  | Tokyo
```

### 对象数组转换

```typescript
import { objectsToMarkdownTable } from "array-to-md-table";

const objects = [
  { name: "Alice", age: 25, city: "New York" },
  { name: "Bob", age: 30, city: "London" },
  { name: "Charlie", age: 35, city: "Tokyo" },
];

const table = await objectsToMarkdownTable(objects);
console.log(table);
```

### 使用选项

```typescript
const table = await arrayToMarkdownTable(data, {
  headers: ["姓名", "年龄", "城市"],
  maxWidth: 20,
  ellipsis: "...",
  prettify: true,
});
```

## API 文档

### `arrayToMarkdownTable(data: any[][], options?: TableOptions): Promise<string>`

将二维数组转换为 Markdown 表格。

**参数:**

- `data`: 二维数组数据
- `options`: 配置选项（可选）

**返回值:** Promise<string> - 格式化后的 Markdown 表格字符串

### `objectsToMarkdownTable(objects: Record<string, any>[], options?: TableOptions): Promise<string>`

将对象数组转换为 Markdown 表格。

**参数:**

- `objects`: 对象数组
- `options`: 配置选项（可选）

**返回值:** Promise<string> - 格式化后的 Markdown 表格字符串

### TableOptions 接口

```typescript
interface TableOptions {
  headers?: string[]; // 自定义表头（可选）
  maxWidth?: number; // 单元格最大宽度，默认 50
  ellipsis?: string; // 截断文本的省略号，默认 '...'
  prettify?: boolean; // 是否使用 Prettier 格式化，默认 true
}
```

## 选项说明

### headers

自定义表头。如果未提供，数组的第一行将作为表头。

### maxWidth

单元格内容的最大宽度。超过此宽度的文本将被截断并添加省略号。

### ellipsis

用于截断文本的省略号字符串。

### prettify

是否使用 Prettier 格式化表格输出。默认启用以获得更好的可读性。

## 开发

### 安装依赖

```bash
pnpm install
```

### 构建项目

```bash
pnpm run build
```

### 运行测试

```bash
pnpm run test
```

### 开发模式

```bash
pnpm run dev
```

### 类型检查

```bash
pnpm run lint
```

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request。
