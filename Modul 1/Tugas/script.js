function goBack() {
    if (document.referrer !== "") {
        window.history.back();
    } else {
        window.location.href = "formulir_pendaftaran.html";
    }
}

function handleFormSubmit(event) {
    event.preventDefault();

    const hobiCheckboxes = document.querySelectorAll('.hobi-checkbox:checked');
    
    if (hobiCheckboxes.length < 2) {
        alert('Silakan pilih minimal 2 hobi untuk melengkapi profil Anda.');
        return false;
    }

    const nama = document.getElementById('namaLengkap').value;
    const email = document.getElementById('emailPendaftar').value;
    const gender = document.querySelector('input[name="jenis_kelamin"]:checked').value;
    const jurusan = document.getElementById('pilihanJurusan').value;
    const alamat = document.getElementById('alamatLengkap').value;
    
    let hobiList = [];
    hobiCheckboxes.forEach(function(item) {
        hobiList.push(item.value);
    });

    const pendaftarBaru = {
        nama: nama,
        email: email,
        gender: gender,
        jurusan: jurusan,
        hobi: hobiList,
        alamat: alamat || '-',
        tanggal: new Date().toLocaleDateString('id-ID', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        }) + ' WIB'
    };

    let daftarMahasiswa = JSON.parse(localStorage.getItem('pendaftar_list')) || [];
    daftarMahasiswa.push(pendaftarBaru);
    localStorage.setItem('pendaftar_list', JSON.stringify(daftarMahasiswa));

    const successDetails = document.getElementById('successDetails');
    successDetails.innerHTML = `
        <div class="modal-details-card">
            <p><strong>Nama:</strong> ${escapeHTML(nama)}</p>
            <p><strong>Email:</strong> ${escapeHTML(email)}</p>
            <p><strong>Jenis Kelamin:</strong> ${escapeHTML(gender)}</p>
            <p><strong>Jurusan:</strong> ${escapeHTML(jurusan)}</p>
            <p><strong>Hobi:</strong> ${escapeHTML(hobiList.join(', '))}</p>
        </div>
    `;

    const modal = document.getElementById('successModal');
    modal.style.display = 'flex';
}

function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
    document.getElementById('registrationForm').reset();
}

function loadPendaftarData() {
    const tableBody = document.getElementById("tableBody");
    const tableWrapper = document.getElementById("tableWrapper");
    const emptyState = document.getElementById("emptyState");
    
    const listPendaftar = JSON.parse(localStorage.getItem("pendaftar_list")) || [];

    if (listPendaftar.length === 0) {
        if (tableWrapper) tableWrapper.style.display = "none";
        if (emptyState) emptyState.style.display = "block";
        return;
    }

    if (tableWrapper) tableWrapper.style.display = "block";
    if (emptyState) emptyState.style.display = "none";

    if (tableBody) {
        tableBody.innerHTML = "";

        listPendaftar.forEach(function(pendaftar, index) {
            const tr = document.createElement("tr");

            let hobiBadges = "";
            if (Array.isArray(pendaftar.hobi)) {
                hobiBadges = pendaftar.hobi.map(function(h) {
                    return `<span class="hobi-tag">${escapeHTML(h)}</span>`;
                }).join("");
            } else {
                hobiBadges = `<span class="hobi-tag">${escapeHTML(pendaftar.hobi)}</span>`;
            }

            const genderBadgeClass = pendaftar.gender === "Pria" ? "badge-pria" : "badge-wanita";

            tr.innerHTML = `
                <td><strong>${index + 1}</strong></td>
                <td>${escapeHTML(pendaftar.nama)}</td>
                <td>${escapeHTML(pendaftar.email)}</td>
                <td><span class="badge ${genderBadgeClass}">${pendaftar.gender}</span></td>
                <td><span class="badge badge-jurusan">${escapeHTML(pendaftar.jurusan)}</span></td>
                <td>${hobiBadges}</td>
                <td title="${escapeHTML(pendaftar.alamat)}">${escapeHTML(pendaftar.alamat)}</td>
                <td>${pendaftar.tanggal || '-'}</td>
                <td>
                    <button class="btn-delete-row" data-index="${index}" title="Hapus Data Ini">
                        <i class="ri-delete-bin-line"></i>
                    </button>
                </td>
            `;

            tableBody.appendChild(tr);
        });
    }
}

function escapeHTML(text) {
    if (!text) return "";
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, function(m) { 
        return map[m]; 
    });
}

function filterData() {
    const input = document.getElementById("searchInput");
    if (!input) return;
    
    const filter = input.value.toLowerCase();
    const table = document.getElementById("pendaftarTable");
    if (!table) return;

    const tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {
        const tdNama = tr[i].getElementsByTagName("td")[1];
        const tdJurusan = tr[i].getElementsByTagName("td")[4];
        
        if (tdNama || tdJurusan) {
            const textNama = tdNama.textContent || tdNama.innerText;
            const textJurusan = tdJurusan.textContent || tdJurusan.innerText;
            
            if (textNama.toLowerCase().indexOf(filter) > -1 || textJurusan.toLowerCase().indexOf(filter) > -1) {
                tr[i].style.display = "";
            } else {
                tr[i].style.display = "none";
            }
        }
    }
}

function deleteSingleRow(index) {
    if (confirm("Apakah Anda yakin ingin menghapus data calon mahasiswa ini?")) {
        let listPendaftar = JSON.parse(localStorage.getItem("pendaftar_list")) || [];
        
        listPendaftar.splice(index, 1);
        
        localStorage.setItem("pendaftar_list", JSON.stringify(listPendaftar));
        
        loadPendaftarData();
    }
}

function clearAllData() {
    if (confirm("Apakah Anda yakin ingin mengosongkan seluruh database pendaftaran? Tindakan ini tidak dapat dibatalkan.")) {
        localStorage.removeItem("pendaftar_list");
        loadPendaftarData();
    }
}

document.addEventListener("DOMContentLoaded", function() {
    const backButtons = document.querySelectorAll('.btn-nav-back');
    backButtons.forEach(function(btn) {
        btn.addEventListener('click', goBack);
    });

    const regForm = document.getElementById('registrationForm');
    if (regForm) {
        regForm.addEventListener('submit', handleFormSubmit);
    }

    const btnCloseModal = document.querySelector('.btn-close');
    if (btnCloseModal) {
        btnCloseModal.addEventListener('click', closeModal);
    }

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', filterData);
    }

    const btnClearAll = document.getElementById('btnClearAll');
    if (btnClearAll) {
        btnClearAll.addEventListener('click', clearAllData);
    }

    const tableBody = document.getElementById('tableBody');
    if (tableBody) {
        tableBody.addEventListener('click', function(event) {
            const btn = event.target.closest('.btn-delete-row');
            if (btn) {
                const index = btn.getAttribute('data-index');
                deleteSingleRow(parseInt(index));
            }
        });
        loadPendaftarData();
    }
});
