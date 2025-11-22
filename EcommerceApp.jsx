import { useState, useMemo, useEffect } from "react";

export default function EcommerceApp() {
  // --- Data & states (stejné funkce jako dříve) ---
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Lego Classic",
      price: 499,
      category: "hracky",
      img: "https://images.unsplash.com/photo-1597067762081-0f6761e6a7f0?w=600",
    },
    {
      id: 2,
      name: "Vysavač Robotický",
      price: 2999,
      category: "domacnost",
      img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba5?w=600",
    },
  ]);

  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("eshop-orders");
    return saved ? JSON.parse(saved) : [];
  });
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("shop");
  const [adminMode, setAdminMode] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [expandedOrder, setExpandedOrder] = useState(null);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "hracky",
    img: "",
  });
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    address: "",
    email: "",
    phone: "",
    delivery: "Zásilkovna",
    payment: "PayPal",
  });

  const ADMIN_SECRET = "mojeheslo123";

  useEffect(() => {
    const savedCart = localStorage.getItem("eshop-cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem("eshop-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("eshop-orders", JSON.stringify(orders));
  }, [orders]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = category === "all" || p.category === category;
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };
  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    const id = Date.now();
    setProducts((prev) => [
      ...prev,
      {
        ...newProduct,
        id,
        price: Number(newProduct.price),
        category: newProduct.category.toLowerCase(),
      },
    ]);
    setNewProduct({ name: "", price: "", category: "hracky", img: "" });
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const editProduct = (id, updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updatedProduct,
              price: Number(updatedProduct.price),
              category: updatedProduct.category.toLowerCase(),
            }
          : p
      )
    );
  };

  const deleteOrder = (id) => {
    const updatedOrders = orders.filter((o) => o.id !== id);
    setOrders(updatedOrders);
    localStorage.setItem("eshop-orders", JSON.stringify(updatedOrders));
  };

  const handleAdminClick = () => {
    if (!adminMode) {
      const pass = prompt("Zadej heslo pro admin panel:");
      if (pass === ADMIN_SECRET) {
        setAdminMode(true);
      } else {
        alert("Špatné heslo!");
      }
    } else {
      setAdminMode(false);
    }
  };

  // --- RENDER ---
  return (
    <div className="es-wrap">
      {/* Inline style for 3D filament / dark theme + UI accents */}
      <style>{`
        :root{
          --accent: #ff6b00;
          --accent-2: #ffb677;
          --card: rgba(20,20,20,0.85);
          --glass: rgba(255,255,255,0.03);
        }
        .es-wrap {
          min-height:100vh;
          color: #e6e6e6;
          font-family: Inter, Arial, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue';
          background: radial-gradient(1200px 600px at 10% 10%, rgba(255,107,0,0.06), transparent 5%),
                      radial-gradient(900px 500px at 90% 90%, rgba(255,183,119,0.04), transparent 5%),
                      linear-gradient(180deg, #0b0b0d 0%, #111214 40%, #16171a 100%);
          position:relative;
          padding-bottom:80px;
          overflow-x:hidden;
        }

        /* subtle filament pattern - repeating linear gradients */
        .es-wrap::before{
          content:'';
          position: absolute;
          inset:0;
          background-image:
            linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px),
            linear-gradient(0deg, rgba(255,255,255,0.008) 1px, transparent 1px);
          background-size: 40px 40px, 40px 40px;
          mix-blend-mode: overlay;
          pointer-events:none;
          z-index:0;
        }

        header.es-header{
          position:relative;
          z-index:5;
          max-width:1200px;
          margin:28px auto;
          display:flex;
          gap:16px;
          align-items:center;
          justify-content:space-between;
          padding:12px 20px;
          background: linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border-radius:12px;
          border:1px solid rgba(255,107,0,0.08);
          box-shadow: 0 6px 30px rgba(2,2,2,0.6), inset 0 1px 0 rgba(255,255,255,0.02);
        }
        .brand {
          display:flex;
          gap:12px;
          align-items:center;
        }
        .logo {
          width:56px;
          height:56px;
          border-radius:10px;
          background: linear-gradient(135deg, #ff6b00, #ffb677);
          display:flex;
          align-items:center;
          justify-content:center;
          font-weight:800;
          color:#111;
          box-shadow: 0 6px 20px rgba(255,107,0,0.12);
        }
        .title {
          font-size:20px;
          font-weight:700;
          letter-spacing:0.6px;
        }

        .controls {
          display:flex;
          gap:10px;
          align-items:center;
        }
        .controls input[type="text"]{
          width:240px;
          padding:8px 10px;
          border-radius:10px;
          border:1px solid rgba(255,255,255,0.04);
          background: var(--glass);
          color: #fff;
          outline:none;
        }
        select.cat {
          padding:8px 10px;
          border-radius:10px;
          background:transparent;
          border:1px solid rgba(255,255,255,0.04);
          color:#fff;
        }
        .btn {
          background: linear-gradient(180deg,var(--accent), #d85a00);
          border:none;
          padding:8px 12px;
          border-radius:10px;
          color:#0b0b0b;
          font-weight:700;
          cursor:pointer;
          box-shadow: 0 8px 20px rgba(255,107,0,0.12);
        }
        .btn.alt {
          background:transparent;
          color:var(--accent-2);
          border:1px solid rgba(255,183,119,0.06);
        }

        /* main grid */
        .main-grid {
          max-width:1200px;
          margin:32px auto;
          z-index:4;
          position:relative;
        }
        .products {
          display:grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap:18px;
        }

        .card {
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border-radius:14px;
          overflow:hidden;
          border:1px solid rgba(255,255,255,0.03);
          box-shadow: 0 8px 30px rgba(2,2,2,0.5);
        }
        .card img {
          width:100%;
          height:150px;
          object-fit:cover;
          display:block;
        }
        .card .meta {
          padding:12px;
        }
        .price {
          font-weight:800;
          color: var(--accent-2);
          margin-bottom:8px;
        }

        /* cart / shop page layout */
        .cart-page {
          max-width:820px;
        }

        /* admin panel */
        .admin-panel {
          position:fixed;
          right:18px;
          top:120px;
          width:360px;
          max-height:100vh;
          overflow:auto;
          background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01));
          border-radius:12px;
          padding:12px;
          border:1px solid rgba(255,107,0,0.06);
          z-index:60;
        }
        .admin-panel h3 { margin:8px 0; color:var(--accent-2) }
        .admin-panel .small { font-size:13px; color:#bdbdbd; }

        /* responsive */
        @media (max-width:760px){
          .controls input[type="text"]{ width:120px; }
          header.es-header{ padding:10px }
          .admin-panel{ position:static; width:auto; max-height:none; margin:20px; }
        }
      `}</style>

      {/* Header */}
      <header className="es-header">
        <div className="brand">
          <div className="logo">3D</div>
          <div>
            <div className="title"> 3D Printing</div>
            <div className="small" style={{ fontSize: 12, color: "#cfcfcf" }}>
              Výtisky a filament
            </div>
          </div>
        </div>

        <div className="controls">
          <input
            type="text"
            placeholder="Hledat..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">Vše</option>
            <option value="hracky">Hračky</option>
            <option value="domacnost">Domácnost</option>
          </select>

          <button className="btn" onClick={() => setPage("cart")}>
            Košík ({cart.reduce((s, i) => s + i.qty, 0)})
          </button>
          <button className="btn alt" onClick={handleAdminClick}>
            {adminMode ? "Zavřít admin" : "Admin"}
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="main-grid">
        {/* Shop page */}
        {page === "shop" && (
          <section className="products">
            {filteredProducts.map((product) => (
              <article className="card" key={product.id}>
                <img src={product.img} alt={product.name} />
                <div className="meta">
                  <h4 style={{ margin: 0 }}>{product.name}</h4>
                  <div className="price">{product.price} Kč</div>
                  <button
                    className="btn"
                    style={{ width: "100%" }}
                    onClick={() => addToCart(product)}
                  >
                    Přidat do košíku
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Cart page */}
        {page === "cart" && (
          <section className="cart-page" style={{ margin: "0 auto" }}>
            <div style={{ marginBottom: 12 }}>
              <button className="btn alt" onClick={() => setPage("shop")}>
                ← Zpět do obchodu
              </button>
            </div>

            <div className="card" style={{ padding: 16 }}>
              <h2 style={{ marginTop: 0 }}>Košík</h2>
              {cart.length === 0 ? (
                <p style={{ color: "#bbb" }}>Košík je prázdný.</p>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "8px 0",
                        borderBottom: "1px solid rgba(255,255,255,0.02)",
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 700 }}>{item.name}</div>
                        <div style={{ color: "#aaa", fontSize: 13 }}>
                          {item.qty} × {item.price} Kč
                        </div>
                      </div>
                      <div
                        style={{
                          display: "flex",
                          gap: 8,
                          alignItems: "center",
                        }}
                      >
                        <button
                          className="btn alt"
                          onClick={() => removeFromCart(item.id)}
                        >
                          X
                        </button>
                      </div>
                    </div>
                  ))}

                  <div
                    style={{
                      textAlign: "right",
                      marginTop: 12,
                      fontWeight: 800,
                    }}
                  >
                    {total} Kč
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <button
                      className="btn"
                      onClick={() => {
                        if (cart.length === 0) {
                          alert("Košík je prázdný!");
                          return;
                        }
                        setCheckout(true);
                      }}
                    >
                      Dokončit objednávku
                    </button>
                  </div>
                </>
              )}
            </div>
          </section>
        )}
      </main>

      {/* Checkout modal */}
      {checkout && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(2,2,2,0.6)",
            zIndex: 70,
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 520,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
              borderRadius: 12,
              padding: 18,
              border: "1px solid rgba(255,107,0,0.06)",
            }}
          >
            <h3 style={{ marginTop: 0 }}>Zadejte své údaje</h3>

            <input
              placeholder="Jméno a příjmení"
              value={customerInfo.name}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, name: e.target.value })
              }
              style={inputStyle()}
            />
            <input
              placeholder="Adresa"
              value={customerInfo.address}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, address: e.target.value })
              }
              style={inputStyle()}
            />
            <input
              placeholder="Email"
              value={customerInfo.email}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, email: e.target.value })
              }
              style={inputStyle()}
            />
            <input
              placeholder="Telefon"
              value={customerInfo.phone}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, phone: e.target.value })
              }
              style={inputStyle()}
            />

            <label
              style={{
                display: "block",
                marginTop: 8,
                marginBottom: 4,
                color: "#ddd",
              }}
            >
              Doprava
            </label>
            <select
              value={customerInfo.delivery}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, delivery: e.target.value })
              }
              style={selectStyle()}
            >
              <option>Zásilkovna</option>
              <option>DPD</option>
              <option>PPL</option>
            </select>

            <label
              style={{
                display: "block",
                marginTop: 8,
                marginBottom: 4,
                color: "#ddd",
              }}
            >
              Platba
            </label>
            <select
              value={customerInfo.payment}
              onChange={(e) =>
                setCustomerInfo({ ...customerInfo, payment: e.target.value })
              }
              style={selectStyle()}
            >
              <option>PayPal</option>
              <option>Převodem</option>
              <option>QR kódem</option>
            </select>

            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
              <button
                className="btn"
                onClick={() => {
                  if (
                    !customerInfo.name ||
                    !customerInfo.address ||
                    !customerInfo.email ||
                    !customerInfo.phone
                  ) {
                    alert("Vyplňte všechny povinné údaje!");
                    return;
                  }
                  const newOrder = {
                    id: Date.now(),
                    items: cart,
                    total,
                    date: new Date().toLocaleString(),
                    customer: customerInfo,
                  };
                  const updatedOrders = [...orders, newOrder];
                  setOrders(updatedOrders);
                  localStorage.setItem(
                    "eshop-orders",
                    JSON.stringify(updatedOrders)
                  );
                  setCart([]);
                  setCheckout(false);
                  setPage("shop");
                  setCustomerInfo({
                    name: "",
                    address: "",
                    email: "",
                    phone: "",
                    delivery: "Zásilkovna",
                    payment: "PayPal",
                  });
                  alert("Objednávka dokončena! Děkujeme za nákup.");
                }}
              >
                Odeslat objednávku
              </button>
              <button className="btn alt" onClick={() => setCheckout(false)}>
                Zrušit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin panel */}
      {adminMode && (
        <aside className="admin-panel" role="region" aria-label="Admin panel">
          <h2 style={{ marginTop: 0 }}>Admin Panel</h2>

          <h3>Přidat nový produkt</h3>
          <input
            placeholder="Název"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
            style={inputSmall()}
          />
          <input
            placeholder="Cena"
            type="number"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
            style={inputSmall()}
          />
          <select
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({ ...newProduct, category: e.target.value })
            }
            style={selectStyle()}
          >
            <option value="hracky">Hračky</option>
            <option value="domacnost">Domácnost</option>
          </select>
          <input
            placeholder="URL obrázku"
            value={newProduct.img}
            onChange={(e) =>
              setNewProduct({ ...newProduct, img: e.target.value })
            }
            style={inputSmall()}
          />
          <button
            className="btn"
            onClick={addProduct}
            style={{ width: "100%" }}
          >
            Přidat produkt
          </button>

          <h3 style={{ marginTop: 14 }}>Správa produktů</h3>
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                borderBottom: "1px solid rgba(255,255,255,0.04)",
                paddingBottom: 8,
                marginBottom: 8,
              }}
            >
              <div style={{ fontWeight: 700 }}>{p.name}</div>
              <div style={{ color: "#aaa", fontSize: 12 }}>
                {p.price} Kč | {p.category}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 6 }}>
                <button className="btn alt" onClick={() => deleteProduct(p.id)}>
                  Smazat
                </button>
                <button
                  className="btn"
                  onClick={() => {
                    const newName = prompt("Nový název produktu:", p.name);
                    const newPrice = prompt("Nová cena produktu:", p.price);
                    const newCategory = prompt(
                      "Nová kategorie produktu (hracky/domacnost):",
                      p.category
                    );
                    const newImg = prompt("Nový obrázek (URL):", p.img);
                    if (newName && newPrice && newCategory) {
                      editProduct(p.id, {
                        name: newName,
                        price: newPrice,
                        category: newCategory,
                        img: newImg,
                      });
                    }
                  }}
                >
                  Editovat
                </button>
              </div>
            </div>
          ))}

          <h3 style={{ marginTop: 12 }}>Objednávky</h3>
          {orders.length === 0 ? (
            <p style={{ color: "#bbb" }}>Žádné objednávky.</p>
          ) : (
            orders.map((o) => (
              <div
                key={o.id}
                style={{
                  border: "1px solid rgba(255,255,255,0.03)",
                  padding: 8,
                  marginBottom: 8,
                  borderRadius: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    cursor: "pointer",
                  }}
                  onClick={() =>
                    setExpandedOrder(expandedOrder === o.id ? null : o.id)
                  }
                >
                  <div style={{ fontWeight: 700 }}>Objednávka {o.id}</div>
                  <div style={{ color: "#ccc" }}>
                    {expandedOrder === o.id ? "▲" : "▼"}
                  </div>
                </div>

                {expandedOrder === o.id && (
                  <div style={{ marginTop: 8 }}>
                    <div style={{ color: "#ddd" }}>
                      <strong>Datum:</strong> {o.date}
                    </div>
                    <div style={{ marginTop: 6 }}>
                      <strong>Jméno:</strong> {o.customer.name}
                    </div>
                    <div>
                      <strong>Adresa:</strong> {o.customer.address}
                    </div>
                    <div>
                      <strong>Email:</strong> {o.customer.email}
                    </div>
                    <div>
                      <strong>Telefon:</strong> {o.customer.phone}
                    </div>
                    <div>
                      <strong>Doprava:</strong> {o.customer.delivery}
                    </div>
                    <div>
                      <strong>Platba:</strong> {o.customer.payment}
                    </div>

                    <div style={{ marginTop: 8 }}>
                      <strong>Položky:</strong>
                      {o.items.map((i) => (
                        <div key={i.id} style={{ fontSize: 13 }}>
                          {i.name} × {i.qty} = {i.qty * i.price} Kč
                        </div>
                      ))}
                    </div>

                    <div style={{ fontWeight: 800, marginTop: 8 }}>
                      Celkem: {o.total} Kč
                    </div>

                    <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                      <button
                        className="btn alt"
                        onClick={() => deleteOrder(o.id)}
                      >
                        Smazat objednávku
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </aside>
      )}

      {/* small helpers as functions to avoid repetition */}
      <script>{`/* noop placeholder for client-side only file */`}</script>
    </div>
  );

  // helper inline styles
  function inputStyle() {
    return {
      width: "100%",
      padding: "10px",
      marginTop: 8,
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.04)",
      background: "transparent",
      color: "#fff",
    };
  }
  function inputSmall() {
    return {
      width: "100%",
      padding: "8px",
      marginTop: 8,
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.04)",
      background: "transparent",
      color: "#fff",
    };
  }
  function selectStyle() {
    return {
      width: "100%",
      padding: "10px",
      marginTop: 8,
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.04)",
      background: "transparent",
      color: "#fff",
    };
  }
}
