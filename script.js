/* =========================================
   FOODIFY
   A Taste of Perfection
========================================= */


/* 1. INGREDIENTS DATABASE */

const steps = [
  {
    title: "Bread & Base",
    subtitle: "Choose your base",
    type: "single",
    items: [
      {
        name: "Classic Burger Bun",
        price: 8000,
        emoji: "🍞",
        image: "images/classic-bun.png"
      },
      {
        name: "Brioche Bun",
        price: 12000,
        emoji: "🍞",
        image: "images/brioche-bun.png"
      },
      {
        name: "Sesame Bun",
        price: 9000,
        emoji: "🥯",
        image: "images/sesame-bun.png"
      },
      {
        name: "Hot Dog Bun",
        price: 7000,
        emoji: "🥖",
        image: "images/hotdog-bun.png"
      },
      {
        name: "Baked Pizza Base",
        price: 15000,
        emoji: "🫓",
        image: "images/pizza-base.png"
      },
      {
        name: "Sandwich Bread",
        price: 6000,
        emoji: "🍞",
        image: "images/sandwich-bread.png"
      },
      {
        name: "Tortilla Wrap",
        price: 9000,
        emoji: "🫓",
        image: "images/tortilla-wrap.png"
      }
    ]
  },

  {
    title: "Sauces",
    subtitle: "Choose your favourite sauces",
    type: "multiple",
    items: [
      {
        name: "Ketchup",
        price: 3000,
        emoji: "🍅",
        image: "images/ketchup.png"
      },
      {
        name: "Mayonnaise",
        price: 3000,
        emoji: "🥣",
        image: "images/mayonnaise.png"
      },
      {
        name: "BBQ Sauce",
        price: 4000,
        emoji: "🥫",
        image: "images/bbq.png"
      },
      {
        name: "Garlic Sauce",
        price: 4000,
        emoji: "🧄",
        image: "images/garlic-sause.png"
      },
      {
        name: "Cheese Sauce",
        price: 5000,
        emoji: "🧀",
        image: "images/cheese-sause.png"
      },
      {
        name: "Mustard",
        price: 3000,
        emoji: "🌭",
        image: "images/mustard.png"
      },
      {
        name: "Sweet Chili",
        price: 4000,
        emoji: "🌶️",
        image: "images/chili.png"
      },
      {
        name: "Pizza Sauce",
        price: 5000,
        emoji: "🍅",
        image: "images/pizza-sause.png"
      },
      {
        name: "Burger Sauce",
        price: 5000,
        emoji: "🍔",
        image: "images/burger-sause.png"
      }
    ]
  },

  {
    title: "Vegetables",
    subtitle: "Make your meal fresh",
    type: "multiple",
    items: [
      {
        name: "Tomato",
        price: 2000,
        emoji: "🍅",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700"
      },
      {
        name: "Lettuce",
        price: 2000,
        emoji: "🥬",
        image: "https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?w=700"
      },
      {
        name: "Cucumber",
        price: 2000,
        emoji: "🥒",
        image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=700"
      },
      {
        name: "Onion",
        price: 1500,
        emoji: "🧅",
        image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=700"
      },
      {
        name: "Pickles",
        price: 2500,
        emoji: "🥒",
        image: "https://images.unsplash.com/photo-1589621316382-008455b857cd?w=700"
      },
      {
        name: "Jalapeno",
        price: 3000,
        emoji: "🌶️",
        image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=700"
      },
      {
        name: "Bell Pepper",
        price: 3000,
        emoji: "🫑",
        image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=700"
      },
      {
        name: "Mushrooms",
        price: 4000,
        emoji: "🍄",
        image: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=700"
      }
    ]
  },

  {
    title: "Meat & Protein",
    subtitle: "Choose your protein",
    type: "multiple",
    items: [
      {
        name: "Beef Patty",
        price: 18000,
        emoji: "🥩",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?w=700"
      },
      {
        name: "Chicken Fillet",
        price: 15000,
        emoji: "🍗",
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=700"
      },
      {
        name: "Crispy Chicken",
        price: 17000,
        emoji: "🍗",
        image: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=700"
      },
      {
        name: "Sausage",
        price: 9000,
        emoji: "🌭",
        image: "https://images.unsplash.com/photo-1524438418049-ab2acb7aa48f?w=700"
      },
      {
        name: "Tuna",
        price: 12000,
        emoji: "🐟",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=700"
      }
    ]
  },

  {
    title: "Extras & Toppings",
    subtitle: "Give your meal the final touch",
    type: "multiple",
    items: [
      {
        name: "Cheddar Cheese",
        price: 5000,
        emoji: "🧀",
        image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=700"
      },
      {
        name: "Mozzarella",
        price: 5000,
        emoji: "🧀",
        image: "https://images.unsplash.com/photo-1559561853-08451507cbe7?w=700"
      },
      {
        name: "Parmesan",
        price: 6000,
        emoji: "🧀",
        image: "https://images.unsplash.com/photo-1589881133595-a3c085cb731d?w=700"
      },
      {
        name: "Onion Rings",
        price: 5000,
        emoji: "🧅",
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=700"
      },
      {
        name: "Crispy Onions",
        price: 3000,
        emoji: "🧅",
        image: "https://images.unsplash.com/photo-1508747703725-719777637510?w=700"
      },
      {
        name: "Extra Meat",
        price: 10000,
        emoji: "🥩",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?w=700"
      },
      {
        name: "Seasonings",
        price: 2000,
        emoji: "🧂",
        image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=700"
      }
    ]
  }
];


/* 2. MAIN VARIABLES */

let currentStep = 0;
let selected = {};
let cart = [];


/* 3. PRICE FUNCTIONS */

function formatPrice(price) {
  return price.toLocaleString("en-US") + " UZS";
}

function getSelectedItems() {
  return Object.values(selected);
}

function getMealTotal() {
  return getSelectedItems().reduce(function(total, item) {
    return total + item.price * item.quantity;
  }, 0);
}


/* 4. DISPLAY INGREDIENTS */

function showStep(step) {
  currentStep = Math.max(0, Math.min(step, steps.length - 1));

  const container = document.getElementById("builderContent");

  if (!container) return;

  const category = steps[currentStep];

  document.querySelectorAll(".step-btn").forEach(function(button, index) {
    button.classList.toggle("active", index === currentStep);
  });

  container.innerHTML = `
    <div class="step-heading">
      <h2>${category.title}</h2>
      <p>${category.subtitle}</p>
    </div>

    <div class="ingredient-grid">

      ${category.items.map(function(item) {
        const chosen = selected[item.name];

        return `
          <div class="ingredient-card ${chosen ? "selected" : ""}">

            <div class="ingredient-image">
              <img
                src="${item.image}"
                alt="${item.name}"
                loading="lazy"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              >

              <span
                class="image-fallback"
                style="display:none;"
              >
                ${item.emoji}
              </span>
            </div>

            <div class="ingredient-info">

              <h3>${item.name}</h3>

              <p class="ingredient-price">
                ${formatPrice(item.price)}
              </p>

              <div class="ingredient-controls">

                <button
                  type="button"
                  onclick="changeQuantity('${item.name}', -1)"
                >
                  −
                </button>

                <span>
                  ${chosen ? chosen.quantity : 0}
                </span>

                <button
                  type="button"
                  onclick="changeQuantity('${item.name}', 1)"
                >
                  +
                </button>

              </div>

            </div>

          </div>
        `;
      }).join("")}

    </div>

    <div class="builder-navigation">

      <button
        class="nav-btn back-btn"
        onclick="showStep(${currentStep - 1})"
        ${currentStep === 0 ? "disabled" : ""}
      >
        Back
      </button>

      <button
        class="nav-btn next-btn"
        onclick="showStep(${currentStep + 1})"
        ${currentStep === steps.length - 1 ? "disabled" : ""}
      >
        Next Step
      </button>

    </div>
  `;

  updatePreview();
}


/* 5. SELECT AND REMOVE INGREDIENTS */

function changeQuantity(name, amount) {
  const category = steps[currentStep];

  const item = category.items.find(function(product) {
    return product.name === name;
  });

  if (!item) return;

  if (!selected[name] && amount > 0) {

    if (category.type === "single") {
      category.items.forEach(function(product) {
        delete selected[product.name];
      });
    }

    selected[name] = {
      name: item.name,
      price: item.price,
      emoji: item.emoji,
      image: item.image,
      quantity: 1
    };

  } else if (selected[name]) {

    selected[name].quantity += amount;

    if (selected[name].quantity <= 0) {
      delete selected[name];
    }

  }

  showStep(currentStep);
}


/* 6. MEAL PREVIEW */

function updatePreview() {
  const items = getSelectedItems();
  const total = getMealTotal();

  const list = document.getElementById("selectedIngredients");
  const totalElement = document.getElementById("builderTotal");
  const previewArea = document.querySelector(".meal-preview-image");

  if (list) {
    if (items.length === 0) {
      list.innerHTML = "<p>Your meal is waiting to be created.</p>";
    } else {
      list.innerHTML = items.map(function(item) {
        return `
          <div class="preview-item">
            <span>
              ${item.emoji} ${item.name} × ${item.quantity}
            </span>

            <strong>
              ${formatPrice(item.price * item.quantity)}
            </strong>
          </div>
        `;
      }).join("");
    }
  }

  if (totalElement) {
    totalElement.textContent = formatPrice(total);
  }

  if (previewArea) {
    if (items.length === 0) {
      previewArea.innerHTML = `
        <img id="mealImage" src="" alt="Your custom meal" style="display:none;">
        <p id="mealPlaceholder">Your meal will appear here.</p>
      `;
    } else {
      const base = items.find(function(item) {
        return steps[0].items.some(function(baseItem) {
          return baseItem.name === item.name;
        });
      });

      const mainImage = base || items[0];

      previewArea.innerHTML = `
        <div style="
          width:100%;
          height:100%;
          display:flex;
          flex-direction:column;
          justify-content:center;
          align-items:center;
          gap:12px;
          padding:12px;
          box-sizing:border-box;
        ">

          <img
            src="${mainImage.image}"
            alt="${mainImage.name}"
            style="
              width:100%;
              height:170px;
              object-fit:contain;
              border-radius:12px;
            "
          >

          <div style="
            display:flex;
            flex-wrap:wrap;
            justify-content:center;
            gap:8px;
          ">

            ${items.map(function(item) {
              return `
                <div style="
                  display:flex;
                  flex-direction:column;
                  align-items:center;
                  width:65px;
                  font-size:11px;
                  text-align:center;
                  gap:4px;
                ">
                  <img
                    src="${item.image}"
                    alt="${item.name}"
                    style="
                      width:55px;
                      height:45px;
                      object-fit:cover;
                      border-radius:8px;
                    "
                  >
                  <span>${item.name}</span>
                </div>
              `;
            }).join("")}

          </div>

        </div>
      `;
    }
  }
}


/* 7. ADD CUSTOM MEAL TO CART */

function addToCart() {
  const items = getSelectedItems();

  if (items.length === 0) {
    alert("Please choose at least one ingredient first.");
    return;
  }

  const meal = {
    id: Date.now(),
    name: "Custom Meal",
    items: items.map(function(item) {
      return { ...item };
    }),
    total: getMealTotal()
  };

  cart.push(meal);

  selected = {};

  showStep(0);
  updateCart();

  alert("Your custom meal has been added to the cart!");
}


/* 8. UPDATE SHOPPING CART */

function updateCart() {
  const cartContainer = document.getElementById("cartItems");
  const cartTotalElement = document.getElementById("cartTotal");

  const total = cart.reduce(function(sum, meal) {
    return sum + meal.total;
  }, 0);

  if (cartContainer) {

    if (cart.length === 0) {
      cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    } else {

      cartContainer.innerHTML = cart.map(function(meal) {
        return `
          <div class="cart-item">

            <div>
              <h3>${meal.name}</h3>

              <p>
                ${meal.items.map(function(item) {
                  return `${item.emoji} ${item.name} × ${item.quantity}`;
                }).join(", ")}
              </p>

              <strong>${formatPrice(meal.total)}</strong>
            </div>

            <button
              type="button"
              onclick="removeFromCart(${meal.id})"
            >
              Remove
            </button>

          </div>
        `;
      }).join("");

    }
  }

  if (cartTotalElement) {
    cartTotalElement.textContent = formatPrice(total);
  }
}


/* 9. REMOVE MEAL FROM CART */

function removeFromCart(id) {
  cart = cart.filter(function(meal) {
    return meal.id !== id;
  });

  updateCart();
}


/* 10. CHECKOUT */

async function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const total = cart.reduce(function(sum, meal) {
    return sum + meal.total;
  }, 0);

  const orderData = {
    items: cart,
    total: total
  };

  try {
    const response = await fetch("http://localhost:8080/order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      throw new Error("Server returned an error: " + response.status);
    }

    alert(
      "Thank you for choosing FOODIFY!\n\n" +
      "Your order has been saved!\n" +
      "Total: " + formatPrice(total)
    );

    cart = [];
    updateCart();

  } catch (error) {
    console.error("FOODIFY checkout error:", error);
    alert(
      "Could not connect to the FOODIFY server.\n" +
      "Please make sure the C++ server is running and try again."
    );
  }
}


/* 11. INITIALIZE WEBSITE */

document.addEventListener("DOMContentLoaded", function() {
  showStep(0);
  updatePreview();
  updateCart();
});