import { Meta, StoryObj } from "@storybook/html-vite";

export type ComboboxArgs = {
  multiple: boolean;
  disabled: boolean;
  readonly: boolean;
  searchable: boolean;
  clearable: boolean;
};

const meta: Meta<ComboboxArgs> = {
  title: "Components/Inputs/Combobox",
};

export default meta;
type Story = StoryObj<ComboboxArgs>;

export const Select: Story = {
  render: () => {
    return `
<select name="fruits" id="combobox-1">
  <option value="apple">Apple</option>
  <option value="orange">Orange</option>
  <option value="banana" selected>Banana</option>
  <option value="grape">Grape</option>
  <option value="kiwi">Kiwi</option>
  <option value="mango">Mango</option>
  <option value="strawberry">Strawberry</option>
  <option value="watermelon">Watermelon</option>
  <option value="pineapple">Pineapple</option>
  <option value="pear">Pear</option>
</select>
<script>
new Bloum.Combobox('#combobox-1');
</script>`;
  },
};
export const SelectSearchable: Story = {
  render: () => {
    return `
<select name="fruits" id="combobox-2">
  <option value="">-----------</option>
  <option value="apple">Apple</option>
  <option value="orange">Orange</option>
  <option value="banana">Banana</option>
  <option value="grape">Grape</option>
  <option value="kiwi">Kiwi</option>
  <option value="mango">Mango</option>
  <option value="strawberry">Strawberry</option>
  <option value="watermelon">Watermelon</option>
  <option value="pineapple">Pineapple</option>
  <option value="pear">Pear</option>
</select>
<script>
new Bloum.Combobox('#combobox-2', { isSearchable: true });
document.getElementById("combobox-2").addEventListener("change", (event) => {
  console.log("Changed");
})
</script>`;
  },
};

export const SelectMultiple: Story = {
  render: () => {
    return `
<select name="fruits" id="combobox-3" required multiple>
  <option value="">Choose a fruit</option>
  <option value="apple">Apple</option>
  <option value="orange">Orange</option>
  <option value="banana" selected>Banana</option>
  <option value="grape">Grape</option>
  <option value="kiwi">Kiwi</option>
  <option value="mango">Mango</option>
  <option value="strawberry" selected>Strawberry</option>
  <option value="watermelon">Watermelon</option>
  <option value="pineapple">Pineapple</option>
  <option value="pear">Pear</option>
</select>
<script>
new Bloum.Combobox('#combobox-3', { isSearchable: true });
document.getElementById("combobox-3").addEventListener("change", (event) => {
  console.log("Changed");
})
</script>
    `;
  },
};

export const SelectWithDataAttributes: Story = {
  render: () => {
    return `
<select name="fruits" id="combobox-4" multiple data-combobox-placeholder="Select a fruit" data-combobox-no-results="No fruits found" data-combobox-searchable="true">
  <option value="apple">Apple</option>
  <option value="orange">Orange</option>
  <option value="banana">Banana</option>
  <option value="grape">Grape</option>
  <option value="kiwi">Kiwi</option>
  <option value="mango">Mango</option>
  <option value="strawberry">Strawberry</option>
  <option value="watermelon">Watermelon</option>
  <option value="pineapple">Pineapple</option>
  <option value="pear">Pear</option>
</select>
<script>
new Bloum.Combobox('#combobox-4');
</script>
    `;
  },
};

export const Disabled: Story = {
  render: () => {
    return `
<div style="display: grid; gap: 1rem; max-width: 20rem;">
  <select name="fruit" id="combobox-5" disabled>
    <option value="apple">Apple</option>
    <option value="banana" selected>Banana</option>
    <option value="kiwi">Kiwi</option>
  </select>
  <select name="fruits" id="combobox-6" multiple disabled>
    <option value="apple" selected>Apple</option>
    <option value="banana" selected>Banana</option>
    <option value="kiwi">Kiwi</option>
  </select>
  <button type="button" class="btn" id="combobox-toggle">Toggle disabled</button>
</div>
<script>
new Bloum.Combobox('#combobox-5');
new Bloum.Combobox('#combobox-6', { isSearchable: true });
document.getElementById("combobox-toggle").addEventListener("click", () => {
  for (const id of ["combobox-5", "combobox-6"]) {
    const select = document.getElementById(id);
    select.disabled = !select.disabled;
  }
});
</script>`;
  },
};
