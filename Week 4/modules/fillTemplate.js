module.exports = function fillTemplate(template, item) {
  let output = template.replace(/\{\{ID\}\}/g, item.id);
  output = output.replace(/\{\{TITLE\}\}/g, item.title);
  output = output.replace(/\{\{ICON\}\}/g, item.icon);
  output = output.replace(/\{\{LOCATION\}\}/g, item.location);
  output = output.replace(/\{\{PRICE\}\}/g, item.price.toFixed(2));
  output = output.replace(/\{\{DESCRIPTION\}\}/g, item.description);

  output = output.replace(
    /\{\{SOLD_OUT_CLASS\}\}/g,
    item.inStock ? "hidden" : "",
  );

  return output;
};
