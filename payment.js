
// FoodExpress checkout.js
// Uploaded UPI QR is embedded directly in this code.

const FOOD_EXPRESS_UPI_QR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAlEAAAI+AQAAAAC0pWL8AAAM2ElEQVR42u1dvY7kxhH+iqREAj6YNBxIgWBO5vAudEbqSaRHcOiMXPgF9Aj3Go7MARw4swKnhjmOlBjqEe5g7onDclDdTXJ+OUPe7s6pCSxubjj82F1d1fXT1dWAu667MtaXsl8V3AIxc2l/0gEhAwDiFohbZCy37dMN4CE3CJHFKg9eSPZTIv/k+s9eAeAt2EOH5bA+MtaWiIgoB5A2/Z0tkYgWcQVwZW77XAJ4SIBMAXiUp1cH7VpdeHPgaO+w7gCrnYRFzNwBWlDgMzaBKBwA60QEJd8Rr0PmGig2AbAVqQPAzOxo77DuHSvQhpG5xafm+/wSFnMDxMy8+YwpATLujLBQ9p6wCfCQtigU8ddp52jvsO4fi3LtqGwjrL9oUShgnRBXvrg42wCUA9n3+vfvvQkWlWpRRXu/igAFoPaRY3dUzblxdFj3ghUAYOuZrwm8+X0D7Agxy3tiEEAdAF7nQKyA7W8Z20O/3jttAHYDncbWxUmW7mO3IJZ3hd5ebBxbx6svGeskf8USDKsArkKm7JGMs19IDABZA6xjpqwFrwM8pD9TCQBhB4TydD23j5EbR4f1rFitxH2T68JZh7OetuVSE2XuJBYtrg3XPjO3AHxmZaMHbhwd1qdgT+w3gIY2ljgf3ZlHMu6QMQMhc+0z1z6XWheZRZsKsPLDEgcwMpQuGEtbOf5aGqu7DStfpMnyQPUM9LpkFme1XmiJNd8DgM9l3Ipx1RBXMVvmhm/0ClexhAcyy/d5op2a5riB1cjf6rINtjy9cidDDuujYAGIWRwVZqSN2F61zgkAUHCHrBH7i+V2mTKXcYdMQW4d1R1HBKU64j4rN44O695lqFBA1jv8XGtDKzU+DIuQhNyLV3+ZMEHanGuXuq5JLqfmZWPlC2JVz9tHHk7o5ZkHknP+QtFLgohFC6QtCuWLkxLbOID8y1zGAxkK5Y9bZ385rLvDCoBa+x2qA5IWlZnvm27EzvXYLVxFwMr6HgUzV7F1FiUO0Ds+FQCELCrKZ6QiQyWIK1AvTK0bR4d1Xz6M8LwJdNWQiFbcoVBAoWCSliWG3P+sMKaZtthOtquEkUM6pdsqN44O635lSOuMyigIAGmr8zGJq1gbWGx9GKSiO7RJJt7OQIbomvdadTeOHrhxdFjPijXVjWiNHsq0ouEGdqGFB4FscVSQajlSkCwCheXyAdw4Pj2WWhAruT96deM5P7iFVoJVbAKsiYjiDusISBvQCsA2EPFSxLwlKrSi2AYAfC630qNsS45XHdanhtWd/vqYtSWxtIFl1kIW/GFtOX0h1WFqrYequOtVlIsDOKy78mEK7uw6jFnLVD4DJHubY+Y6ZlmeYTapmtk/fXFvxDw7wverXnGVg1up2ovHAflX3RPQK18Qq3racVwtgaUNpC+XwNIDGC6A5QNMVE6h6UWsV4AHPABv5mO9kaz9BK8mYD0kwPoL8WMqgOsdUdbafZkVvgOAn+Dr+gCPxNa9Ycr7JRrTrug0uXYlAHB+3u6d0scA7+TD9/PH8UsD8m4+1sp0Tro6C6v6YD69nYtFfZaTmovl9TR/Nxcr6Ke23VysLwcbKcuZWKvBrP52AtZWNMuaxCrbhMxrIt4EQFy9G3pCGyJsAmAb4EHzf8aMTTRtvh+MXnNhhrvIX4OOfZjLqwOC80wsPoE7246ukjlYySg5sY7mYK1GY6eCWX0cCXQzi175yLppvWux6kGTypFS7PaCw6ObrfVhxFFBpmNpNQD4/CAskRlm4D/LLa2idBTOZoR6l9nLr76dxmBnsbwOAL7q9Vh+O5bhAcNX1ep2rGgvj7ZOZvBEM26fmkGvRAHAD/ZHTTTXxmx7N3hGrZRVreeKcsCPN2LllWay/Kwnf8ImD47NXeUpI7rREtce8YdslqZ2etjoGjOAbGXIRA8qsxtnYhygRjTbVyDeZ6vydtp3hiyfH5tlrsLyMIkVprWrNc2jvXnyeqygn8XK2e1qLMnzKcI9yed7O8XjO48V9ZotmRwHYP55x8w75hZ280tN/zakDo2XEjZ4zSx83wHhjvlH5nKQD0BA4EkbW+vElom36sczGGpfOxCRByS9FvAmuKHozM/a+bTnBXi1l0OaMrGexar6D111eTK8uME6lCGkPywYn/j8BcW/ypHHBoC9p4ulIe5QMEPqNOkMGQmaifxwnzqDzmzZLGPmMpanqlFOTTUoAjDVKwPyvae869j9YRa92oXGcelYmnaNH2mJdnl4JO/l9fGMKFyD1Z2Zha7EurgHzwCvRvYMDzbQmA3MsY6YETcgo4gyfctuex5mQi+/N3CZIX6idsFhfQpYyQ1ohUKf/K+lAUDBu2MyVAK6lC2ZTGjJxrnTtUzvULPlN2Lxx+hj8JHoVT4/7b1r3zdtLpyqaytr9tGeNUJ7BvkhucalAzysU735nzusibCJwMxM1K96VXZtSEoHbIP+/9xhHfORerUnrkwtRa9qkXE8YCZakle7mVj1dX08SxJ1HVZ+yugeRgMu9mJSXG6iVe3NpPf4LZmSPQEm4cVsegHS2jK31h2h0rd06QAga2iwlpnvR0kOiJ6fCl40mOzDmOtv+M+kbp6bfxutbndEmmaRehH2RHSdXeBd56LVN7frgJirm9u1oN9x5GZ+c7v4OlWr4wAw6zA6SAy9cab3csyuTAkvk9RnMvVlQr6wt/mECjvoTZ9d+nS2XH6VkFxY57vKeLqw/nhBpm6RbV6AXrYhZTPB5PemzW5v1WVxnKqlNqul7dX88k/IZPibyBkAIGWzltkPQQuudQmbWLY9Zw0m5GMqgMdCRLP6WObX0ONS/sQ1PsN5rPGqfTQL6/voGu/0Yu7KZM1x3TSSz8MasUFZz+P7gRLzL1nn3nhmac8wRYBSD0ByXg91kgtg26DPrCnU8Hdpa0MFsgIKkw8wZS1zWPk56ebRvh4sJ3zbzsNSQ39vXl4H3vVj519MmbuYU/PGfHx10WG7mOsT9dJYzsNCHk53sS5h1aZn/nzd8YMh2KtJWI0UAxzlCHV9asKv5cMfNbfW/Z6APALydn9mMvnRkGoZw/oA2v0h6yq1ozo1tgTUtFjanwDgd8vo2rAEqL6YzTRNbxdANyVRdNoaK08yACbbE49L0EtnGP59Cay9HN15ffwOwCTPdgLWT1P0rOZ5HTROlT6QKWSApE6m8vu9MJJmJnszu367zOismVy3bRXpt7fS3KR3+9bRqGGlWrKe6FP77vWCWKsX2keHNe0ygd3M1Gcabhzri5mZ8s1KxwKkPpOjvcP6FLDa29GkTqB4I5lRNmJkSREmfUvvy4RRT11f3Rlw9QF+SVjVglj5c/WxOoyVlNNelZ/QQ5KdnDEP69UW9swAKWGjVVRpSthITvP+/jTHq58u1tW3bstnejr7/iCHsp8jqDfXRUWVJ6eQgvtY2kDZ2PMCVJ/8r7fdFLXfl7Jt9NG27S+nvonDelasZjnETIGr0BYBkKTLRswyhd4sa3QJwcZWdaqOnDlLhz5ycHC4uS2NGyxIr6vnryfK7ewc33/ScQDxX3pvREeN+0CxVRLWh+HWZhFU4r9oH+aIdVde15rajaPDeulYzQFWzPx1QvwQiSW1IULKTBQAWw9rsyEjZGzM8bYBCkVcPhLJrhxQ1syrB7Ovptw4OqynxapvmvONVcVepoBsS4ywIQC8ISD+LwGgTP2mW0cNZX+JeLMipP8ixAxsE2QM4DFiN44O6/6wKjtz07HX5AAQHS7bNXvzva5Xa6ueicPv2zXRMmZzKIAx82ydJ7Pco/PS3Dg6rPvyYQDgGwWkPzK++Z9w8GvmKvwAwOcq3Ek2jM+sQi7xGSPWezP/wcw/7/jHd5IL41k9tkr6KkAKqCJdFjfSchkAqkXZp+5IabfAQxI4+8th3aMM6Yu5BVdGd9jSTYA5VKYdnN1s9mUSn/Dd2yN5IkfD3sPbLg4w7aoWxMoXwfIW7GN3F7RfWayiz6wEQqbskWglBhbpGEDWAGsiWvlMWYsHClAopr8qfWYgO/vLYd091sycGiMoCO1JTgVzvwEN/QaawRPDIwVdrXOHdcdYZsFfDb6TIgCrgWip8S0Eoos8mDo1AJjfE9c+P9AXTERUmqLO3CF9L1Woap/pdYvCVhbsAF8iCW4cHdbLwWrP3jqCtaOCH6kEMaUt1gmIyMPmV1KQOX0kVsBD2gEAERHlADbRiXaVtsme9WHq4Kj/4sbRYd1nHKBQtsaZrdNsDtc0t0w+wPC8GV0fwOxtbm6sG6WOfOdiaQ7rzrCYqF/0Z35P2BCVMTOlO8ofPXuUAABJ1dwRJdaHofx0u/YUTuNo/yRY9e1A7YR9c/lErOCJ9xh8bHolp6IHo1iaztRMxwagLQKgtw3oerVVf2qn43uHdfT6P+zKuKSWDOaDAAAAAElFTkSuQmCC";

const user = requireUser();
const cart = getCart(user.email);

if (!cart.length) {
    location.replace("menu.html#cart");
    throw new Error("empty cart");
}

const t = totals(cart);
let method = "";
let upiDemoConfirmed = false;

$("#payAmount").textContent = money(t.total);
$("#payItems").textContent = cart.map(i => `${i.name} × ${i.qty}`).join(", ");

function select(m) {
    method = m;
    upiDemoConfirmed = false;

    $$(".method").forEach(el =>
        el.classList.toggle("selected", el.dataset.m === m)
    );

    $("#upiForm").classList.toggle("hidden", m !== "UPI");
    $("#cardForm").classList.toggle("hidden", m !== "Card");

    if (m === "UPI") renderUpiQr();

    const confirmBtn = $("#upiConfirmBtn");

    if (confirmBtn) {
        confirmBtn.disabled = false;
        confirmBtn.textContent = "I have scanned and paid";
    }

    const confirmMsg = $("#upiConfirmMsg");

    if (confirmMsg) confirmMsg.textContent = "";
}

$$(".method").forEach(el => {
    el.onclick = () => {
        el.querySelector("input").checked = true;
        select(el.dataset.m);
    };
});

// DISPLAY YOUR UPLOADED QR IMAGE

function renderUpiQr() {
    let qrElement = $("#upiQr");

    if (!qrElement) {
        return toast(
            "UPI QR display area was not found in checkout.html.",
            "error"
        );
    }

    if (qrElement.tagName.toLowerCase() !== "img") {
        const img = document.createElement("img");
        img.id = "upiQr";
        img.alt = "FoodExpress UPI payment QR code";
        qrElement.replaceWith(img);
        qrElement = img;
    }

    qrElement.src = FOOD_EXPRESS_UPI_QR;
    qrElement.alt = "FoodExpress UPI payment QR code";
    qrElement.style.display = "block";
    qrElement.style.width = "220px";
    qrElement.style.height = "220px";
    qrElement.style.maxWidth = "100%";
    qrElement.style.objectFit = "contain";
    qrElement.style.margin = "12px auto";
    qrElement.style.background = "#ffffff";

    const vpaLabel = $("#upiVpa");

    if (vpaLabel) {
        vpaLabel.textContent =
            "Scan this QR code using your UPI app.";
    }
}

// CARD INPUT FORMATTING

$("#cardNumber").addEventListener("input", e => {
    e.target.value = e.target.value
        .replace(/\D/g, "")
        .slice(0, 16)
        .replace(/(.{4})/g, "$1 ")
        .trim();
});

$("#expiry").addEventListener("input", e => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 4);

    if (v.length > 2) {
        v = v.slice(0, 2) + "/" + v.slice(2);
    }

    e.target.value = v;
});

$("#cvv").addEventListener("input", e => {
    e.target.value = e.target.value
        .replace(/\D/g, "")
        .slice(0, 3);
});

// CARD VALIDATION

const luhn = num => {
    let s = 0;
    let alt = false;

    for (let i = num.length - 1; i >= 0; i--) {
        let d = +num[i];

        if (alt) {
            d *= 2;
            if (d > 9) d -= 9;
        }

        s += d;
        alt = !alt;
    }

    return s % 10 === 0;
};

// PAYMENT VALIDATION

function validate() {
    if (!method) {
        return "Please choose a payment method.";
    }

    if (method === "UPI") {
        if (!upiDemoConfirmed) {
            return "Scan the QR and tap I have scanned and paid first.";
        }
    }

    if (method === "Card") {
        const num = $("#cardNumber").value.replace(/\s/g, "");

        if (num.length !== 16 || !luhn(num)) {
            return "Enter a valid 16-digit card number.";
        }

        if (!$("#cardName").value.trim()) {
            return "Enter the name on the card.";
        }

        const m = $("#expiry").value.match(/^(\d{2})\/(\d{2})$/);

        if (!m || +m[1] < 1 || +m[1] > 12) {
            return "Enter expiry as MM/YY.";
        }

        const now = new Date();

        if (
            2000 + +m[2] < now.getFullYear() ||
            (
                2000 + +m[2] === now.getFullYear() &&
                +m[1] < now.getMonth() + 1
            )
        ) {
            return "This card has expired.";
        }

        if ($("#cvv").value.length !== 3) {
            return "Enter the 3-digit CVV.";
        }
    }

    return "";
}

// PLACE ORDER

$("#payBtn").onclick = () => {
    const err = validate();

    if (err) {
        return toast(err, "error");
    }

    const orders = getOrders();
    let orderId;

    do {
        orderId = "FE" + Math.floor(1000 + Math.random() * 9000);
    } while (orders.some(o => o.orderId === orderId));

    const cod = method === "Cash on Delivery";

    orders.push({
        orderId,
        userName: user.name,
        userEmail: user.email,
        address: user.address,

        food: cart.map(i => `${i.name} × ${i.qty}`).join(", "),
        items: cart,
        total: t.total,
        paymentMethod: method,

        paymentStatus: cod
            ? "Pay on delivery"
            : (
                method === "UPI"
                    ? "Demo confirmation — not bank verified"
                    : "Demo payment — not charged"
            ),

        upiUtr: "",
        status: CONFIG.STATUSES[0],
        date: new Date().toLocaleString()
    });

    DB.set("foodOrders", orders);

    addNotification(
        "New order",
        `Order ${orderId} from ${user.name} · ${money(t.total)} · ${method}`
    );

    saveCart(user.email, []);

    $("#payForm").classList.add("hidden");
    $("#done").classList.remove("hidden");
    $("#doneId").textContent = orderId;

    if (method === "UPI") {
        $("#done").querySelector("p").textContent =
            "Demo confirmation recorded (not verified by your bank). Your order ID is " +
            orderId + ".";
    }
};

// BACK BUTTON

$("#backBtn").onclick = () => {
    location.href = "menu.html#cart";
};

// UPI CONFIRMATION BUTTON

const upiConfirmBtn = $("#upiConfirmBtn");

if (upiConfirmBtn) {
    upiConfirmBtn.onclick = () => {
        if (method !== "UPI") return;

        upiDemoConfirmed = true;

        $("#upiConfirmMsg").textContent =
            "Demo confirmation recorded. This is not bank-verified payment confirmation.";

        upiConfirmBtn.textContent = "✓ Payment marked (Demo)";
        upiConfirmBtn.disabled = true;
    };
}
