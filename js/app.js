// ===============================
// ALKE WALLET - app.js
// ===============================

$(document).ready(function () {

  // -----------------------------
  // MENU: fadeIn suave
  // -----------------------------
  if ($(".menu-box").length) {
    $(".menu-box").hide().fadeIn(600);
  }

  // -----------------------------
  // DEPOSIT: alerta de éxito (fadeIn)
  // Requiere:
  //  - form con id="depositForm"
  //  - input con id="depositAmount"
  //  - div alert con id="depositAlert"
  // -----------------------------
  if ($("#depositForm").length) {
    $("#depositForm").on("submit", function (e) {
      e.preventDefault();

      const amount = Number($("#depositAmount").val());

      // Validación básica (opcional, pero suma)
      if (!amount || amount <= 0) {
        $("#depositAlert")
          .removeClass("alert-success")
          .addClass("alert-danger")
          .text("⚠️ Ingresa un monto válido mayor a 0.")
          .fadeIn();
        return;
      }

      $("#depositAlert")
        .removeClass("alert-danger")
        .addClass("alert-success")
        .text("✅ Depósito realizado con éxito")
        .fadeIn();

      $("#depositAmount").val("");
    });
  }

  // -----------------------------
  // SENDMONEY: Agregar contacto (modal)
  // Requiere:
  //  - form id="addContactForm"
  //  - ul id="contactList"
  //  - inputs: contactName, contactCbu, contactAlias, contactBank
  //  - modal id="addContactModal"
  // -----------------------------
  if ($("#addContactForm").length) {
    $("#addContactForm").on("submit", function (e) {
      e.preventDefault();

      const name = $("#contactName").val();
      const cbu = $("#contactCbu").val();
      const alias = $("#contactAlias").val() || "—";
      const bank = $("#contactBank").val();

      const li = `
        <li class="list-group-item">
          <span class="contact-name">${name}</span>
          <span class="contact-details">CBU: ${cbu}, Alias: ${alias}, Banco: ${bank}</span>
        </li>
      `;

      $("#contactList").append(li);

      // limpiar form
      this.reset();

      // cerrar modal
      $("#addContactModal").modal("hide");
    });
  }

  // -----------------------------
  // SENDMONEY: alerta al enviar dinero
  // Requiere:
  //  - form principal (el primero de la página)
  //  - div alert id="sendAlert"
  // -----------------------------
  if ($("#sendAlert").length) {
    // OJO: en sendmoney hay 2 forms (principal + modal).
    // Seleccionamos SOLO el form principal: el que NO es #addContactForm
    $("form").not("#addContactForm").on("submit", function (e) {
      e.preventDefault();

      $("#sendAlert").stop(true, true).fadeIn();

      setTimeout(function () {
        $("#sendAlert").fadeOut();
      }, 2500);
    });
  }

  // -----------------------------
  // SENDMONEY: autocompletar / filtro de contactos
  // Requiere:
  //  - input id="searchContact"
  //  - li dentro de #contactList
  // -----------------------------
  if ($("#searchContact").length) {
    $("#searchContact").on("keyup", function () {
      const value = $(this).val().toLowerCase();

      $("#contactList li").filter(function () {
        $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
      });
    });
  }

});
