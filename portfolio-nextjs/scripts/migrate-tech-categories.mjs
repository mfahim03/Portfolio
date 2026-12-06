import { createResourceRecord, listResource, updateResourceRecord } from "../models/portfolio-model.js";
import { initialContent } from "../lib/portfolio-content.js";

const categories = initialContent["tech-categories"];
const itemsByName = new Map(initialContent["tech-items"].map((item) => [item.name.toLowerCase(), item]));
const existingCategories = await listResource("tech-categories");
const categoryById = new Map(existingCategories.map((category) => [category.id, category]));

for (const category of categories) {
  if (categoryById.has(category.id)) {
    await updateResourceRecord("tech-categories", category.id, { name: category.name, sort_order: category.sort_order });
  } else {
    await createResourceRecord("tech-categories", category, category.id);
  }
}

const existingItems = await listResource("tech-items");
const movedCount = new Map();
for (const item of existingItems) {
  const knownItem = itemsByName.get(item.name.toLowerCase());
  const categoryId = knownItem?.category_id || "mobile";
  const fallbackOrder = (movedCount.get(categoryId) || 0) + 50;
  const sortOrder = knownItem?.sort_order ?? fallbackOrder;
  movedCount.set(categoryId, (movedCount.get(categoryId) || 0) + 1);
  if (item.category_id !== categoryId || item.sort_order !== sortOrder) {
    await updateResourceRecord("tech-items", item.id, { category_id: categoryId, sort_order: sortOrder });
  }
}

console.log(`Updated ${categories.length} tech categories and moved ${existingItems.length} tech items into the new groups.`);
