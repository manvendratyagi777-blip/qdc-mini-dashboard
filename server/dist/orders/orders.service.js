"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const ORDERS = [
    {
        id: 'ORD-1001',
        customerName: 'Alice Johnson',
        createdAt: new Date().toISOString(),
        garments: [
            { id: 'G-1', description: 'Blue Shirt', status: 'received' },
            { id: 'G-2', description: 'Black Trousers', status: 'in_cleaning' },
        ],
    },
    {
        id: 'ORD-1002',
        customerName: 'Bob Singh',
        createdAt: new Date().toISOString(),
        garments: [
            { id: 'G-3', description: 'Wedding Gown', status: 'ready' },
        ],
    },
];
let OrdersService = class OrdersService {
    findAll() {
        return ORDERS;
    }
    findOne(id) {
        return ORDERS.find((o) => o.id === id);
    }
    getGarmentStatusSummary() {
        const summary = {};
        for (const order of ORDERS) {
            for (const garment of order.garments) {
                summary[garment.status] = (summary[garment.status] || 0) + 1;
            }
        }
        return summary;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)()
], OrdersService);
//# sourceMappingURL=orders.service.js.map