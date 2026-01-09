// script.js

document.addEventListener("DOMContentLoaded", function () {
    var expenseForm = document.getElementById("expense-form");
    var expenseList = document.getElementById("expense-list");
    var totalAmount = document.getElementById("total-amount");
    var filterCategory = document.getElementById("filter-category");

    if (!expenseForm || !expenseList || !totalAmount || !filterCategory) {
        return;
    }

    var expenses = [];

    expenseForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var name = document.getElementById("expense-name").value;
        var amount = Number(document.getElementById("expense-amount").value);
        var category = document.getElementById("expense-category").value;
        var date = document.getElementById("expense-date").value;

        if (!name || !amount || !category || !date) {
            return;
        }

        var expense = {
            id: Date.now(),
            name: name,
            amount: amount,
            category: category,
            date: date
        };

        expenses.push(expense);
        displayExpenses(expenses);
        updateTotalAmount();

        expenseForm.reset();
    });

    expenseList.addEventListener("click", function (e) {
        var target = e.target;
        var id = Number(target.getAttribute("data-id"));

        if (!id) {
            return;
        }

        if (target.classList.contains("delete-btn")) {
            expenses = expenses.filter(function (expense) {
                return expense.id !== id;
            });
            displayExpenses(expenses);
            updateTotalAmount();
        }

        if (target.classList.contains("edit-btn")) {
            var expense = null;

            for (var i = 0; i < expenses.length; i++) {
                if (expenses[i].id === id) {
                    expense = expenses[i];
                    break;
                }
            }

            if (!expense) {
                return;
            }

            document.getElementById("expense-name").value = expense.name;
            document.getElementById("expense-amount").value = expense.amount;
            document.getElementById("expense-category").value = expense.category;
            document.getElementById("expense-date").value = expense.date;

            expenses = expenses.filter(function (exp) {
                return exp.id !== id;
            });

            displayExpenses(expenses);
            updateTotalAmount();
        }
    });

    filterCategory.addEventListener("change", function () {
        var category = this.value;

        if (category === "All") {
            displayExpenses(expenses);
        } else {
            var filtered = expenses.filter(function (expense) {
                return expense.category === category;
            });
            displayExpenses(filtered);
        }
    });

    function displayExpenses(list) {
        expenseList.innerHTML = "";

        for (var i = 0; i < list.length; i++) {
            var expense = list[i];
            var row = document.createElement("tr");

            row.innerHTML =
                "<td>" + expense.name + "</td>" +
                "<td>$" + expense.amount.toFixed(2) + "</td>" +
                "<td>" + expense.category + "</td>" +
                "<td>" + expense.date + "</td>" +
                "<td>" +
                "<button class='edit-btn' data-id='" + expense.id + "'>Edit</button> " +
                "<button class='delete-btn' data-id='" + expense.id + "'>Delete</button>" +
                "</td>";

            expenseList.appendChild(row);
        }
    }

    function updateTotalAmount() {
        var total = 0;

        for (var i = 0; i < expenses.length; i++) {
            total += expenses[i].amount;
        }

        totalAmount.textContent = total.toFixed(2);
    }
});
