import { arrayToMarkdownTable, objectsToMarkdownTable } from "../src/index";

describe("arrayToMarkdownTable", () => {
  it("should convert 2D array to markdown table", async () => {
    const data = [
      ["Name", "Age", "City"],
      ["Alice", 25, "New York"],
      ["Bob", 30, "London"],
      ["Charlie", 35, "Tokyo"],
    ];

    const result = await arrayToMarkdownTable(data);

    expect(result).toBe(`Name    | Age | City    
Alice   | 25  | New York
Bob     | 30  | London  
Charlie | 35  | Tokyo   `);
  });

  it("should handle empty array", async () => {
    expect(await arrayToMarkdownTable([])).toBe("");
    expect(await arrayToMarkdownTable([[]])).toBe("");
  });

  it("should handle custom headers", async () => {
    const data = [
      ["Alice", 25, "New York"],
      ["Bob", 30, "London"],
    ];

    const result = await arrayToMarkdownTable(data, {
      headers: ["姓名", "年龄", "城市"],
    });

    expect(result).toContain("姓名");
    expect(result).toContain("Alice");
  });

  it("should format table with prettier when prettify is true", async () => {
    const data = [
      ["Name", "Age", "City"],
      ["Alice", 25, "New York"],
      ["Bob", 30, "London"],
    ];

    const result = await arrayToMarkdownTable(data, { prettify: true });

    expect(result).toContain("Name");
    expect(result).toContain("Alice");
    expect(result).toContain("Bob");
  });

  it("should truncate long text with maxWidth", async () => {
    const data = [
      [
        "Short",
        "Very long text that should be truncated to fit within the maximum width",
      ],
      ["Test", "Another long text example"],
    ];

    const result = await arrayToMarkdownTable(data, {
      maxWidth: 20,
      ellipsis: "...",
    });

    expect(result).toContain("...");
  });
});

describe("objectsToMarkdownTable", () => {
  it("should convert array of objects to markdown table", async () => {
    const objects = [
      { name: "Alice", age: 25, city: "New York" },
      { name: "Bob", age: 30, city: "London" },
      { name: "Charlie", age: 35, city: "Tokyo" },
    ];

    const result = await objectsToMarkdownTable(objects);

    expect(result).toContain("name");
    expect(result).toContain("Alice");
    expect(result).toContain("25");
  });

  it("should use custom headers for objects", async () => {
    const objects = [
      { name: "Alice", age: 25 },
      { name: "Bob", age: 30 },
    ];

    const result = await objectsToMarkdownTable(objects, {
      headers: ["姓名", "年龄"],
    });

    expect(result).toContain("姓名");
    expect(result).toContain("年龄");
  });

  it("should handle missing properties in objects", async () => {
    const objects = [{ name: "Alice", age: 25 }, { name: "Bob" }];

    const result = await objectsToMarkdownTable(objects);

    expect(result).toContain("Alice");
    expect(result).toContain("Bob");
  });
});
