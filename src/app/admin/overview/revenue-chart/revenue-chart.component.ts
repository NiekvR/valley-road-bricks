
import {AfterViewInit, Component, ElementRef, Input, OnChanges, OnDestroy, ViewChild} from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import {
    ChartConfiguration,
    ChartOptions
} from 'chart.js';
import {Rental} from "../../../models/rental.model";

@Component({
    selector: 'app-revenue-chart',
    standalone: true,
    imports: [BaseChartDirective, CurrencyPipe],
    templateUrl: './revenue-chart.component.html',
    styleUrl: './revenue-chart.component.scss'
})
export class RevenueChartComponent
    implements OnChanges, AfterViewInit, OnDestroy {

    @Input() rentals: Rental[] = [];

    @ViewChild(BaseChartDirective)
    chart?: BaseChartDirective<'bar'>;

    @ViewChild('chartContainer', { read: ElementRef })
    chartContainer?: ElementRef<HTMLElement>;

    private resizeObserver?: ResizeObserver;

    currentYear = new Date().getFullYear();

    totalRevenue = 0;

    chartData: ChartConfiguration<'bar'>['data'] = {
        labels: [],
        datasets: [{
            label: 'Omzet',
            data: [],
            backgroundColor: '#b8864b',
            hoverBackgroundColor: '#9b6c37',
            borderRadius: 6,
            barPercentage: 0.65
        }]
    };

    chartOptions: ChartOptions<'bar'> = {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: (context) => {
                        return new Intl.NumberFormat('nl-NL', {
                            style: 'currency',
                            currency: 'EUR'
                        }).format(context.parsed.y ?? 0);
                    }
                }
            }
        },
        scales: {
            x: {
                grid: {
                    display: false
                }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    callback: (value) => {
                        return new Intl.NumberFormat('nl-NL', {
                            style: 'currency',
                            currency: 'EUR',
                            maximumFractionDigits: 0
                        }).format(Number(value));
                    }
                }
            }
        }
    };


    ngOnChanges(): void {
        this.updateChart();
    }

    ngAfterViewInit(): void {
        this.observeContainer();

        requestAnimationFrame(() => {
            this.chart?.chart?.resize();
            this.chart?.chart?.update('none');
        });
    }



    private observeContainer(): void {
        const container = this.chartContainer?.nativeElement;

        if (!container) {
            return;
        }

        this.resizeObserver = new ResizeObserver(entries => {
            const { width, height } = entries[0].contentRect;

            if (width > 0 && height > 0) {
                requestAnimationFrame(() => {
                    this.chart?.chart?.resize();
                    this.chart?.chart?.update('none');
                });
            }
        });

        this.resizeObserver.observe(container);
    }


    ngOnDestroy(): void {
        this.resizeObserver?.disconnect();
    }


    updateChart(): void {
        const monthlyRevenue = new Array(12).fill(0);

        this.totalRevenue = 0;

        for (const rental of this.rentals ?? []) {

            if (rental.status === 'cancelled' || !rental.startDate) {
                continue;
            }

            // Ondersteun zowel Date-strings als ISO-datums.
            const startDate = new Date(rental.startDate);

            if (isNaN(startDate.getTime())) {
                continue;
            }

            if (startDate.getFullYear() !== this.currentYear) {
                continue;
            }

            const revenue = Number(rental.totalPrice) || 0;

            monthlyRevenue[startDate.getMonth()] += revenue;
            this.totalRevenue += revenue;
        }

        // Update bestaande dataset in plaats van het volledige object te vervangen.
        this.chartData.labels = Array.from(
            { length: 12 },
            (_, index) => new Date(this.currentYear, index, 1)
                .toLocaleDateString('nl-NL', { month: 'short' })
        );

        this.chartData.datasets[0].data = monthlyRevenue;

        // Chart.js opnieuw laten renderen.
        this.chart?.chart?.update('none');
    }

}
