import { Component } from "../core/Component";

export class ListItem extends Component {
  setup(props) {
    this.$rootElement = document.createElement("div");
    this.$rootElement.className = "donate-item";

    this.$rootElement.innerHTML = `
      ${props.date} - <b>$${props.amount}</b>
    `;
  }
}
