const fetch = globalThis.fetch;
(async () => {
  try {
    const loginRes = await fetch("http://localhost:4000/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "admin@labootik.ci", password: "Labootik2026!" }),
    });
    console.log("login status", loginRes.status);
    const loginData = await loginRes.json();
    console.log("login token", loginData.token?.slice(0, 20));

    const payload = {
      name: "Test produit frontend",
      description: "Test images",
      price: 1000,
      category: "Test",
      images: [
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==",
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==",
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==",
        "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQottAAAAABJRU5ErkJggg==",
      ],
      stock_quantity: 10,
      sku: "TESTIMG",
    };

    const prodRes = await fetch("http://localhost:4000/admin/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + loginData.token,
      },
      body: JSON.stringify(payload),
    });
    console.log("prod status", prodRes.status);
    console.log(await prodRes.text());
  } catch (e) {
    console.error(e);
  }
})();
