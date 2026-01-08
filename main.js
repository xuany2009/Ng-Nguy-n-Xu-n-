// ngô nguyễn xuân ý 24NT01057
const dsdv = [
    {
        ten: "Mèo",
        nguon: "./images/con cat/meo1.jpg",
        folder: './images/con cat',
        imgCount: 16,
        prefix: 'meo',
    },
    {
        ten: "Chó",
        nguon: "./images/con dog/cho1.jpg",
        folder: './images/con dog',
        imgCount: 10,
        prefix: 'cho',
    },
    {
        ten: "Rùa",
        nguon: "./images/con rua/rua1.jpg",
        folder: './images/con rua',
        imgCount: 9,
        prefix: 'rua',
    },
    {
        ten: "Chim",
        nguon: "./images/con chim/chim1.jpg",
        folder: './images/con chim',
        imgCount: 9,
        prefix: 'chim',
    },
];

const hienthiDSdv = document.getElementById("dvList");
const galleryContainer = document.getElementById("gallery");

dsdv.forEach(dv => {
    const thedv = document.createElement("div");
    thedv.classList.add("dv-card");

    // Nội dung trong thẻ
    thedv.innerHTML = `
        <img src="${dv.nguon}" alt="${dv.ten}">
        <div class="dv-name">${dv.ten}</div>
    `;

    thedv.addEventListener("click", () => {
        loadGallery(dv);
    });

    function loadGallery(dv) {
        galleryContainer.innerHTML = "";

        for (let i = 1; i <= dv.imgCount; i++) {
            const img = document.createElement("img");
            img.src = `${dv.folder}/${dv.prefix}${i}.jpg`;
            img.alt = `${dv.ten} ${i}`;
            galleryContainer.appendChild(img);
        }
    }

    hienthiDSdv.appendChild(thedv);
});