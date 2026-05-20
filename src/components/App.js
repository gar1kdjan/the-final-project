import { Component } from "../core/Component";
import { Form } from "./Form";
import { List } from "./List";

export class App extends Component {
  setup() {
    this.state = {
      donates: [],
      totalAmount: 0,
    };

    this.$rootElement = document.createElement("div");
    this.$rootElement.className = "app";

    const $totalAmount = document.createElement("h1");
    $totalAmount.className = "total-amount";
    $totalAmount.innerHTML = "Итого: $<span>0</span>";

    this.$totalAmount = $totalAmount.querySelector("span");

    const donateForm = new Form({
      onSubmit: this.onItemCreate.bind(this),
    });

    this.donateList = new List();

    this.$rootElement.append(
      $totalAmount,
      donateForm.$rootElement,
      this.donateList.$rootElement,
    );
  }

  onItemCreate(amount) {
    const donate = {
      amount,
      date: new Date().toLocaleString(),
    };

    this.state.donates.push(donate);
    this.state.totalAmount += amount;

    this.$totalAmount.textContent = this.state.totalAmount;

    this.donateList.addItem(donate);
  }
}
