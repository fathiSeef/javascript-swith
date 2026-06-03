let category = "food";
let stock = 8;
let expiryDays = 8;

switch (category) {

    case "electronics":
        console.log("Category: Electronics");

        if (stock > 10) {
            console.log("Stock Available");
        } else if (stock > 0) {
            console.log("Low Stock");
        } else {
            console.log("Out of Stock");
        }
        break;

    case "food":
        console.log("Category: Food");

        if (stock > 10) {
            if (expiryDays <= 7) {
                console.log("Warning: stock available but Product expires soon!");
            }
            else {
                console.log("stock available and Product is fresh.");
            }
        }
        else {
            if (stock > 0) {
                if (expiryDays <= 7) {
                    console.log("Warning: low stock and Product expires soon!");
                }
                else {
                    console.log("low stock but Product is fresh.");
                }

            }
            else {
                console.log("stock unavailable")
            }

        }
        break;

    case "furniture":
        console.log("Category: Furniture");

        if (stock > 10) {
            console.log("Stock Available");
        } else if (stock > 0) {
            console.log("Low Stock");
        } else {
            console.log("Out of Stock");
        }
        break;

    default:
        console.log("Invalid Category");
}


let role = "student";
let attendence = 88;
let scholarship = true;

switch (role) {
    case "admin":
        console.log("admin panel");
        break;

    case "teaher":
        console.log("teacher panel");
        break;

    case "student":
        console.log("student panel");

        if (attendence > 85) {
            if (scholarship === true) {
                console.log("exam eligible");
            } else {
                console.log("not eligible for exam due to no any scholarship available");
            }
        } else {
            console.log("not eligible for exam due to no low attendence");
        }

        break;

}

let discount;
let amount = 20000;
let paymentMethod = "card";

switch (paymentMethod) {
    case "cash":
        if (amount > 10000) {
            discount = amount * 0.6
        } else {
            discount = amount * 0.3
        }
        break;

    case "card":
        if (amount > 10000) {
            discount = amount * 0.4
        } else {
            discount = amount * 0.2
        }
        break;

    case "online":
        if (amount > 10000) {
            discount = amount * 0.2
        } else {
            discount = amount * 0.1
        }
        break;
}


let patientType = "emergency";
let age = 30;

switch (patientType) {
    case "emergency":
        if (age>50) {
            console.log("admit to theatre A");
        } else {
            console.log("admit to theatre B");
        }
        break;

    case "regular":
        if (age>50) {
             console.log("register for regular clinic");
        } else {
            console.log("register for monthly clinic");
        }
        break;
}    


let accountType = "savings";
let balance = 30000;

switch (accountType) {
    case "savings":
        if (balance<5000) {
            console.log("your account balance is low");
        } else {
            console.log("you account is safe");
        }
        break;

    case "current":
        if (balance<15000) {
             console.log("your account balance is low");
        } else {
            console.log("you account is safe");
        }
        break;
}  


let dis;
let purchase = 20000;
let thingcategory = "grocery";

switch (thingcategory) {
    case "grocery":
        if (purchase > 10000) {
            dis = purchase * 0.4
        } else {
            dis = purchase * 0.2
        }
        break;

    case "electronics":
        if (purchase > 10000) {
            dis = purchase * 0.6
        } else {
            dis = purchase * 0.3
        }
        break;

    case "clothing":
        if (purchase > 10000) {
            dis = purchase * 0.2
        } else {
            dis = purchase * 0.1
        }
        break;
}

let finalAmount = purchase-dis
console.log(finalAmount);