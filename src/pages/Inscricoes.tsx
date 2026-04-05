import React from "react";
export default function Inscricoes() {
  return (
    <div>
      <h2>Inscreva seu Pet</h2>
      <form>
        <label>
          Nome do dono:
          <input type="text" />
        </label>
        <br />
        <label>
          Nome do pet:
          <input type="text" />
        </label>
        <br />
        <label>
          Idade do pet:
          <input type="number" />
        </label>
        <br />
        <button type="submit">Enviar inscrição</button>
      </form>
    </div>
  );
}