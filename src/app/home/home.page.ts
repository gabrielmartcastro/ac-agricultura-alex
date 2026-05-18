import { Component } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: "app-home",
  templateUrl: "home.page.html",
  styleUrls: ["home.page.scss"],
  standalone: false,
})
export class HomePage {
  mes1: number = 0;
  mes2: number = 0;
  mes3: number = 0;
  mes4: number = 0;
  tempMedia: number = 0;
  culturas: string[] = [];

  constructor(public router: Router) {}

  pinFormatter(value: number) {
    return `${value}°C`;
  }

  calcularMedia(n1: number, n2: number, n3: number, n4: number) {
    return (n1 + n2 + n3 + n4) / 4;
  }

  sugerirCultura() {
    this.tempMedia = this.calcularMedia(
      this.mes1,
      this.mes2,
      this.mes3,
      this.mes4,
    );

    this.culturas = [];

    if (this.tempMedia >= 15 && this.tempMedia <= 25) {
      this.culturas.push("Morangos");
    }
    if (this.tempMedia >= 15 && this.tempMedia <= 30) {
      this.culturas.push("Laranjas");
    }
    if (this.tempMedia >= 20 && this.tempMedia <= 30) {
      this.culturas.push("Uvas");
    }
    if (this.tempMedia >= -10 && this.tempMedia <= 5) {
      this.culturas.push("Pinheiros");
    }

    if (this.tempMedia >= -5 && this.tempMedia <= 10) {
      this.culturas.push("Maçãs");
    }

    if (this.tempMedia >= 0 && this.tempMedia <= 12) {
      this.culturas.push("Trigo");
    }

    if (this.tempMedia >= 5 && this.tempMedia <= 18) {
      this.culturas.push("Batatas");
    }

    if (this.tempMedia >= 10 && this.tempMedia <= 20) {
      this.culturas.push("Café");
    }

    if (this.tempMedia >= 12 && this.tempMedia <= 22) {
      this.culturas.push("Tomates");
    }

    if (this.tempMedia >= 15 && this.tempMedia <= 25) {
      this.culturas.push("Morangos");
    }

    if (this.tempMedia >= 15 && this.tempMedia <= 30) {
      this.culturas.push("Laranjas");
    }

    if (this.tempMedia >= 18 && this.tempMedia <= 35) {
      this.culturas.push("Milho");
    }

    if (this.tempMedia >= 20 && this.tempMedia <= 30) {
      this.culturas.push("Uvas");
    }

    if (this.tempMedia >= 22 && this.tempMedia <= 35) {
      this.culturas.push("Cana-de-açúcar");
    }

    if (this.tempMedia >= 25 && this.tempMedia <= 40) {
      this.culturas.push("Algodão");
    }

    if (this.tempMedia >= 30 && this.tempMedia <= 50) {
      this.culturas.push("Tâmaras");
    }

    if (this.tempMedia >= 35 && this.tempMedia <= 55) {
      this.culturas.push("Cactos");
    }

    this.encaminharCultura();
  }

  encaminharCultura() {
    this.router.navigateByUrl(`/cultura-sugerida/${this.culturas}`);
  }
}
