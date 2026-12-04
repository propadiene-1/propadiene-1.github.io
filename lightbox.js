// click an image inside a <figure> (one that isn't wrapped in a link) to see it big.
// click anywhere to close.

const viewer = document.createElement("dialog");
viewer.innerHTML = "<img alt=''>";
viewer.onclick = () => viewer.close();
document.body.append(viewer);

document.querySelectorAll("figure > img").forEach((img) => {
  img.onclick = () => {
    viewer.querySelector("img").src = img.src;
    viewer.showModal();
  };
});
