document.addEventListener('DOMContentLoaded', () => {
    const modeToggle = document.getElementById('modeToggle');
    const addCardButton = document.getElementById('addCardButton');
    const cardContainer = document.getElementById('cardContainer');
    const showFormButton = document.getElementById('showFormButton');
    const searchButton = document.getElementById('searchButton');
    const dataFormModal = document.getElementById('dataFormModal');
    const closeFormModal = document.getElementById('closeFormModal');
    const closeFormButton = document.getElementById('closeFormButton');
    const myForm = document.getElementById('myForm');
    
    let cardCount = 4; // Mulai dengan 4 kartu seperti di video

    // --- Inisialisasi Kartu Awal (Opsional, tapi membantu)
    for (let i = 1; i <= cardCount; i++) {
        createCard(i);
    }

    // Fungsi untuk membuat dan menambahkan kartu
    function createCard(id) {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-card-id', id);

        card.innerHTML = `
            <button class="delete-button" data-id="${id}">&times;</button>
            <div class="card-title">Card ${id}</div>
            <p>Ini card ke-${id}</p>
        `;

        cardContainer.appendChild(card);
    }
    
    // --- 1. Logika Mode Malam/Terang
    modeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        modeToggle.textContent = isDarkMode ? 'Mode Terang' : 'Mode Malam';
    });

    // --- 2. Logika Tambah Card
    addCardButton.addEventListener('click', () => {
        cardCount++;
        createCard(cardCount);
    });

    // --- 3. Logika Hapus Card (menggunakan Event Delegation)
    cardContainer.addEventListener('click', (event) => {
        if (event.target.classList.contains('delete-button')) {
            const cardId = event.target.getAttribute('data-id');
            
            // Konfirmasi NIM (seperti di video)
            const inputNIM = prompt(`Masukkan NIM Mahasiswa TI untuk Card ${cardId}:`);
            
            if (inputNIM === null) {
                // Pengguna menekan 'Cancel'
                return; 
            }
            
            if (inputNIM.trim() === "") {
                // Memastikan NIM tidak kosong
                alert("NIM tidak boleh kosong!");
                return;
            }
            
            // Lanjutkan proses penghapusan
            const cardToRemove = document.querySelector(`.card[data-card-id="${cardId}"]`);
            if (cardToRemove) {
                cardToRemove.remove();
            }
        }
    });

    // --- 4. Logika Tampilkan Form (Modal)
    showFormButton.addEventListener('click', () => {
        dataFormModal.style.display = 'block';
    });
    
    // Logika Tutup Modal
    closeFormModal.addEventListener('click', () => {
        dataFormModal.style.display = 'none';
    });

    closeFormButton.addEventListener('click', (event) => {
        event.preventDefault(); // Mencegah submit form jika tombolnya ada di dalam form
        dataFormModal.style.display = 'none';
    });
    
    // Tutup modal jika mengklik di luar area modal
    window.addEventListener('click', (event) => {
        if (event.target === dataFormModal) {
            dataFormModal.style.display = 'none';
        }
    });

    // Handle submit form (Opsional)
    myForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const nama = document.getElementById('nama').value;
        const email = document.getElementById('email').value;
        
        alert(`Data disubmit:\nNama: ${nama}\nEmail: ${email}`);
        dataFormModal.style.display = 'none';
        myForm.reset();
    });

    // --- 5. Logika Pencarian (Search)
    searchButton.addEventListener('click', () => {
        const nimToSearch = prompt("Masukkan NIM Mahasiswa TI:");
        
        if (nimToSearch === null || nimToSearch.trim() === "") {
            if (nimToSearch === "") {
                 alert("NIM tidak boleh kosong!");
            }
            return; // Batalkan jika menekan 'Cancel' atau NIM kosong
        }
        
        // Simulasikan logika pencarian dan hasil
        // Dalam aplikasi nyata, ini akan melibatkan panggilan API
        const lastTwoDigits = nimToSearch.slice(-2);
        let kom = (parseInt(lastTwoDigits) % 10) + 1; // Logika simulasi sederhana
        
        alert(`NIM ${nimToSearch} berada di KOM ${kom}`);
    });
});