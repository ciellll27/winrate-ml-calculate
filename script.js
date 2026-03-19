document
  .getElementById("winrate-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let totalMatches = document.getElementById("total-matches").value;
    let currentWR = document.getElementById("current-wr").value;
    let desiredWR = document.getElementById("desired-wr").value;
    let resultBox = document.getElementById("result");

    function cleanInput(input) {
      return parseFloat(input.replace(/%/, "").replace(",", "."));
    }

    const totalMatchesNumber = parseFloat(totalMatches.replace(",", "."));
    const currentWRNumber = cleanInput(currentWR);
    const desiredWRNumber = cleanInput(desiredWR);

    // Reset animasi (biar kalau diklik berkali-kali animasinya ngulang)
    resultBox.classList.remove("show");
    // Force reflow agar animasi bisa jalan ulang
    void resultBox.offsetWidth;

    // Validasi Input
    if (
      isNaN(totalMatchesNumber) ||
      isNaN(currentWRNumber) ||
      isNaN(desiredWRNumber)
    ) {
      resultBox.innerHTML = "⚠️ Harap masukkan nilai angka yang valid.";
      resultBox.classList.add("show");
      return;
    }

    // Validasi Logika Game
    if (desiredWRNumber >= 100) {
      resultBox.innerHTML =
        "❌ Target Winrate maksimal adalah <b>99.9%</b> (Tinggalin 0.1% buat jatah kalah wkwk).";
      resultBox.classList.add("show");
      return;
    }

    if (desiredWRNumber <= currentWRNumber) {
      resultBox.innerHTML =
        "😎 Target Winrate kamu sudah tercapai atau lebih rendah dari sekarang.";
      resultBox.classList.add("show");
      return;
    }

    // Rumus
    function rumus(tMatch, tWr, wrReq) {
      let tWin = tMatch * (tWr / 100);
      let tLose = tMatch - tWin;
      let sisaWr = 100 - wrReq;
      let wrResult = 100 / sisaWr;
      let seratusPersen = tLose * wrResult;
      let final = seratusPersen - tMatch;
      return Math.ceil(final); // Pakai Math.ceil supaya pembulatan ke atas (lebih aman untuk target)
    }

    const additionalMatchesNeeded = rumus(
      totalMatchesNumber,
      currentWRNumber,
      desiredWRNumber,
    );

    // Output Hasil
    resultBox.innerHTML = `Kamu butuh sekitar <b>${additionalMatchesNeeded} kemenangan beruntun (Win Streak)</b> untuk mencapai Winrate <b>${desiredWRNumber}%</b>. Semangat Solo Rank! 🔥`;
    resultBox.classList.add("show");
  });
