import { Controller } from "@hotwired/stimulus"
import TomSelect from "tom-select/dist/esm-browser/tom-select.complete.js"

export default class extends Controller {
  connect() {
    if (this.element.tomselect) return

    this.select = new TomSelect(this.element, {
      create: false,
      allowEmptyOption: true,
      maxOptions: null,
      sortField: [{ field: "text", direction: "asc" }],
      placeholder: this.element.dataset.placeholder || "Search time zones..."
    })
  }

  disconnect() {
    if (this.select) {
      this.select.destroy()
      this.select = null
    }
  }
}
