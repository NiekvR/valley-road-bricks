import { Component } from '@angular/core';
import {HeaderComponent} from "../../components/header/header.component";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {FooterComponent} from "../../components/footer/footer.component";
import {environment} from "../../../environment";

@Component({
  selector: 'app-gift-voucher',
    imports: [
        HeaderComponent,
        FormsModule,
        ReactiveFormsModule,
        FooterComponent
    ],
  templateUrl: './gift-voucher.component.html',
  styleUrl: './gift-voucher.component.scss',
})
export class GiftVoucherComponent {
    name = '';
    email = '';
    amount: number | undefined;
    message = '';

    readonly whatsappNumber = environment.phone_number;
    readonly emailAddress = environment.email;

    sendWhatsApp(): void {
        const message = `
Hoi Valley Road Bricks! 👋

Mijn naam is ${this.name || '[naam]'}.

Onderwerp: ${this.amount}

${this.message}

${this.email ? `Je kunt mij bereiken via: ${this.email}` : ''}
    `.trim();

        const url =
            `https://wa.me/${this.whatsappNumber}` +
            `?text=${encodeURIComponent(message)}`;

        window.open(url, '_blank');
    }

    sendEmail(): void {
        const subject = 'Aanvraag kadobon';

        const body = `
Hoi Valley Road Bricks,

Mijn naam is ${this.name || '[naam]'}.

${this.message}

Mijn e-mailadres:
${this.email}

Groeten,
${this.name}
    `.trim();

        const url =
            `mailto:${this.emailAddress}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        window.location.href = url;
    }

}
