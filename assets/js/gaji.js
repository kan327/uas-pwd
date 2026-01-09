function hitungGaji() {
    // Get input values
    const gajiPokok = parseInt(document.getElementById('gajiPokok').value) || 0;
    const jamLembur = parseInt(document.getElementById('jamLembur').value) || 0;
    
    // Constants
    const TARIF_LEMBUR = 20000; // Rp 20,000 per hour
    
    // Calculate total overtime pay
    const totalLembur = jamLembur * TARIF_LEMBUR;
    
    // Calculate gross salary
    const gajiKotor = gajiPokok + totalLembur;
    
    // Calculate income tax based on gross salary
    let pajak = 0;
    if (gajiKotor < 5000000) {
        pajak = gajiKotor * 0.05; // 5%
    } else if (gajiKotor >= 5000000 && gajiKotor <= 10000000) {
        pajak = gajiKotor * 0.10; // 10%
    } else {
        pajak = gajiKotor * 0.15; // 15%
    }
    
    // Calculate net salary
    const gajiBersih = gajiKotor - pajak;
    
    // Update output values by ID
    document.getElementById('outGajiPokok').textContent = `Rp ${gajiPokok.toLocaleString('id-ID')}`;
    document.getElementById('outTotalLembur').textContent = `Rp ${totalLembur.toLocaleString('id-ID')}`;
    document.getElementById('outGajiKotor').textContent = `Rp ${gajiKotor.toLocaleString('id-ID')}`;
    document.getElementById('outPajak').textContent = `Rp ${Math.round(pajak).toLocaleString('id-ID')}`;
    document.getElementById('outGajiBersih').textContent = `Rp ${Math.round(gajiBersih).toLocaleString('id-ID')}`;
}

// Run calculation on page load with default values
window.addEventListener('DOMContentLoaded', function() {
    hitungGaji();
});
