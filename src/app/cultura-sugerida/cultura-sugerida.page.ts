import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-cultura-sugerida",
  templateUrl: "./cultura-sugerida.page.html",
  styleUrls: ["./cultura-sugerida.page.scss"],
  standalone: false,
})
export class CulturaSugeridaPage implements OnInit {
  culturas: any;
  listaCulturas: string[] = [];
  culturasFormatado: string = "";

  constructor(private activatedRoute: ActivatedRoute) {}

  ngOnInit() {
    this.culturas = this.activatedRoute.snapshot.paramMap.get("culturas");
    this.listaCulturas = this.culturas.split(",");
    for (let i = 0; i < this.listaCulturas.length; i++) {
      this.culturasFormatado += `${this.listaCulturas[i]} `;
    }
  }
}
