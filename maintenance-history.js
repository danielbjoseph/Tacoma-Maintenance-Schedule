window.TACOMA_MAINTENANCE_HISTORY = {
  "vehicle": "2022 Toyota Tacoma V6 SR5 Access Cab 6' bed",
  "sourceNote": "Transcribed from scanned invoices in 'Scanned Maintenance Docs.zip' and JOSEPH_1_SVCINV_TSCS467040_032026_1_Images.PDF (duplicate of the 20MAY26 file). Amounts are invoice values attributed to schedule service IDs from itemList.json. Tax, shop supplies, discounts and non-schedule work stay in 'other'. Bundled services (e.g. rotation labor inside an oil service) have cost null.",
  "costBasis": {
    "gross": "Invoice value of the work performed (what it would cost at the dealer).",
    "paid": "Amount the owner paid out of pocket. Toyota Care and warranty work is $0."
  },
  "visits": [
    {
      "id": "2022-09-02",
      "date": "2022-09-02",
      "odometer": 3795,
      "shop": "Toyota of Colorado Springs",
      "invoice": "537233",
      "invoiceTotal": 38.02,
      "paid": 0,
      "paidNote": "Toyota Care no-cost service (labor only)",
      "services": [
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": 38.02,
          "note": "Tire rotation, multi-point inspection"
        }
      ],
      "other": [],
      "confidence": "high",
      "sources": [
        "02SEP22.pdf"
      ],
      "notes": "Brake-lining and tire-pressure fields are blank on the write-up."
    },
    {
      "id": "2023-03-24",
      "date": "2023-03-24",
      "odometer": 9217,
      "shop": "Toyota of Colorado Springs",
      "invoice": "552591",
      "invoiceTotal": 116.13,
      "paid": 0,
      "paidNote": "Toyota Care no-cost service",
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 116.13,
          "note": "7 qt Toyota 0W-20 + oil filter + labor; labor includes rotation"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": null,
          "note": "Rotation bundled in oil service labor"
        }
      ],
      "other": [],
      "confidence": "high",
      "sources": [
        "24MAR23.pdf"
      ],
      "notes": "Recall check: none open. The repair estimate on this file shows a negative total (-5.19) that does not match the invoice; invoice values were used."
    },
    {
      "id": "2023-06-20",
      "date": "2023-06-20",
      "odometer": 14915,
      "shop": "AutoFair Toyota of Tewksbury, MA",
      "invoice": "54489",
      "invoiceTotal": 87.5,
      "paid": 0,
      "paidNote": "Toyota Care no-cost service (labor)",
      "services": [
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": 87.5,
          "note": "Tire rotation (labor)"
        }
      ],
      "other": [],
      "confidence": "high",
      "sources": [
        "20JUN23.pdf"
      ],
      "notes": "Tread 8/32 on all tires; brakes 8 mm. The invoice lists delivery date 13JUL22, which conflicts with the 02SEP22 in-service date on the other invoices."
    },
    {
      "id": "2023-09-13",
      "date": "2023-09-13",
      "odometer": 19953,
      "shop": "Voss Toyota, Beavercreek OH",
      "invoice": "TOCS470521",
      "invoiceTotal": 112.94,
      "paid": 112.94,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 112.94,
          "note": "20K synthetic oil service: 7 qt synthetic, oil filter, labor (rotation included)"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": null,
          "note": "Rotation bundled in 20K service labor"
        }
      ],
      "other": [
        {
          "description": "Car wash (declined)",
          "cost": 0
        }
      ],
      "confidence": "high",
      "sources": [
        "13SEP23.pdf"
      ],
      "notes": "No payment method printed on the invoice."
    },
    {
      "id": "2023-11-21",
      "date": "2023-11-21",
      "odometer": 25205,
      "shop": "Voss Toyota, Beavercreek OH",
      "invoice": "TOCS474069",
      "invoiceTotal": 33.75,
      "paid": 33.75,
      "paidNote": "Invoice describes this as a complimentary 25K service, but shows a charge; payment method not shown. Confirm.",
      "services": [
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": 33.75,
          "note": "Tire rotation. No oil change at 25K."
        }
      ],
      "other": [],
      "confidence": "high",
      "sources": [
        "21NOV23.pdf"
      ],
      "notes": "Tires 8/32 front, 9/32 rear. Torque spec 85 recorded."
    },
    {
      "id": "2024-02-15",
      "date": "2024-02-15",
      "odometer": 32201,
      "shop": "Voss Toyota, Beavercreek OH",
      "invoice": "TOCS478154",
      "invoiceTotal": 399.21,
      "paid": 399.21,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 68.6,
          "note": "Synthetic 0W-20 oil and filter, gasket"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": 19.99,
          "note": "Tire rotation labor"
        },
        {
          "ids": [
            6,
            7,
            8
          ],
          "action": "serviced",
          "cost": 265.39,
          "note": "Transfer case + front and rear differential drain/fill with fluid and gaskets"
        }
      ],
      "other": [
        {
          "description": "Shop supplies",
          "cost": 19.99
        }
      ],
      "confidence": "high",
      "sources": [
        "15FEB24.pdf"
      ],
      "notes": "Inspection recommends front wiper blades (not a schedule item). Tire pressure fields are ambiguous on the inspection form (35/35 vs 32 factory spec)."
    },
    {
      "id": "2024-05-14",
      "date": "2024-05-14",
      "odometer": 35075,
      "shop": "Voss Toyota, Beavercreek OH",
      "invoice": "TOCS482491",
      "invoiceTotal": 159.08,
      "paid": 159.08,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 70.91,
          "note": "7 qt synthetic 0W-20, oil filter, gasket, labor"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": 19.99,
          "note": "4-tire rotation labor"
        }
      ],
      "other": [
        {
          "description": "Recall 24TA05 axle shaft nut replacement (warranty)",
          "cost": 0
        },
        {
          "description": "Front wiper blades (2) + labor",
          "cost": 53.48
        },
        {
          "description": "Shop supplies",
          "cost": 4.64
        }
      ],
      "confidence": "high",
      "sources": [
        "14MAY24.pdf"
      ],
      "notes": "The invoice says tire pressures were checked and adjusted, but the inspection form leaves those fields blank and the rotation box is unchecked. Card approval reads 05036I."
    },
    {
      "id": "2024-07-19",
      "date": "2024-07-19",
      "odometer": 39942,
      "shop": "Voss Toyota, Beavercreek OH",
      "invoice": "TOCS486204",
      "invoiceTotal": 154.88,
      "paid": 154.88,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 74.61,
          "note": "7 qt synthetic 0W-20, oil filter, gasket, labor"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": 19.99,
          "note": "4-tire rotation labor"
        }
      ],
      "other": [
        {
          "description": "Front wiper blades (2) + labor",
          "cost": 59.06
        },
        {
          "description": "Key fob coin cell CR2016",
          "cost": 6.5
        },
        {
          "description": "Labor and parts discounts",
          "cost": -20
        },
        {
          "description": "Shop supplies",
          "cost": 4.93
        }
      ],
      "confidence": "high",
      "sources": [
        "19JUL24.pdf"
      ],
      "notes": "This file is a reprint (REPRINT# 1) of invoice TOCS486204."
    },
    {
      "id": "2024-10-03",
      "date": "2024-10-03",
      "odometer": 45738,
      "shop": "Voss Toyota, Beavercreek OH",
      "invoice": "TOCS490119",
      "invoiceTotal": 23.05,
      "paid": 23.05,
      "services": [
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": 19.99,
          "note": "4-tire rotation labor"
        }
      ],
      "other": [
        {
          "description": "Basic bay service (no charge)",
          "cost": 0
        },
        {
          "description": "Shop supplies",
          "cost": 1.6
        }
      ],
      "confidence": "high",
      "sources": [
        "03OCT24.pdf"
      ],
      "notes": "No oil change at this visit. Receipt prints the city as 'BEAVERCREEK T, OH'."
    },
    {
      "id": "2024-11-27",
      "date": "2024-11-27",
      "odometer": 49865,
      "shop": "Walker Auto Group, Miamisburg OH",
      "invoice": "6124335/1",
      "invoiceTotal": 90.29,
      "paid": 90.29,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 83.99,
          "note": "Synthetic 0W-20 oil and filter, drain plug gasket, labor"
        }
      ],
      "other": [
        {
          "description": "Mount and balance new tires + alignment (new tires prepaid on body-shop RO DT001-05537-DU)",
          "cost": 0
        }
      ],
      "confidence": "high",
      "sources": [
        "27NOV24.pdf"
      ],
      "notes": "No tire rotation recorded. The 'Approved Services' summary page ($380.49, tax $26.55) does not reconcile with this invoice; the invoice total was used."
    },
    {
      "id": "2025-02-24",
      "date": "2025-02-24",
      "odometer": 54913,
      "shop": "Voss Toyota, Beavercreek OH",
      "invoice": "TOCS497040",
      "invoiceTotal": 111.25,
      "paid": 111.25,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 79.95,
          "note": "Up to 7 qt 0W-20 synthetic, oil filter, gasket, labor"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": 19.99,
          "note": "4-tire rotation labor"
        }
      ],
      "other": [
        {
          "description": "Shop supplies",
          "cost": 4.28
        }
      ],
      "confidence": "high",
      "sources": [
        "24FEB25.pdf"
      ],
      "notes": "Rear drums checked (no cost). Cabin and engine air filter checks are in an ambiguous MPI column. Rear drum lining reading (4 mm) is low confidence."
    },
    {
      "id": "2025-04-03",
      "date": "2025-04-03",
      "odometer": 58883,
      "shop": "AutoFair Toyota of Tewksbury, MA",
      "invoice": "104778",
      "invoiceTotal": 2310.99,
      "paid": 2310.99,
      "paidNote": "Payment method not stated on the scan; assumed paid in full by owner. Confirm.",
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 88.83,
          "note": "Oil and filter change: labor, 0W-20 synthetic, filter, gasket"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": 39.99,
          "note": "Tire rotation, set all pressures, fluid top-off"
        },
        {
          "ids": [
            3
          ],
          "action": "replaced",
          "cost": 66.98,
          "note": "Cabin air filter: labor + filter"
        },
        {
          "ids": [
            4
          ],
          "action": "replaced",
          "cost": 66.98,
          "note": "Engine air filter: labor + filter"
        },
        {
          "ids": [
            9
          ],
          "action": "replaced",
          "cost": 709.61,
          "note": "Tune-up, 6 spark plugs: labor + plugs"
        },
        {
          "ids": [
            11
          ],
          "action": "serviced",
          "cost": 235.92,
          "note": "Coolant system flush (labor + 3 units Toyota SLLC)"
        },
        {
          "ids": [
            12
          ],
          "action": "serviced",
          "cost": 448.84,
          "note": "Transmission fluid flush: labor + 12 qt WS + gasket"
        },
        {
          "ids": [
            16
          ],
          "action": "serviced",
          "cost": 190.08,
          "note": "Brake fluid flush (moisture build-up): labor + fluid"
        },
        {
          "ids": [
            6,
            7,
            8
          ],
          "action": "serviced",
          "cost": 333.23,
          "note": "Front/rear differentials and transfer case service: labor, 75W-90 gear lube, gaskets"
        },
        {
          "ids": [
            13
          ],
          "action": "serviced",
          "cost": 114.5,
          "note": "Rear drum brakes cleaned, adjusted and re-lubricated; shoes tightened (not replaced)"
        }
      ],
      "other": [
        {
          "description": "PCV valve replacement (repair, not a schedule item)",
          "cost": 136.59
        },
        {
          "description": "Rental car process (offset by CTD discount)",
          "cost": 0
        },
        {
          "description": "CTD discount",
          "cost": -200
        },
        {
          "description": "Shop charge for repair order",
          "cost": 36.21
        }
      ],
      "confidence": "medium",
      "sources": [
        "03APR25.pdf"
      ],
      "notes": "Low-resolution scan; figures reconcile (labor 1780.80, parts 709.75, discounts 259.00, tax 43.23). A page shows an estimate of $108.69 that does not match the final total. Driveshaft work is not itemized here (see 05NOV25 for driveshaft lube)."
    },
    {
      "id": "2025-11-05",
      "date": "2025-11-05",
      "odometer": 69748,
      "shop": "Jim Hudson Toyota, Sumter SC",
      "invoice": "TSCS461025",
      "invoiceTotal": 166.92,
      "paid": 166.92,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 160.33,
          "note": "70K package: oil and filter change (package labor $111.34 + filter + oil + drain washer)"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": null,
          "note": "Tire rotation, included in 70K package"
        },
        {
          "ids": [
            5
          ],
          "action": "serviced",
          "cost": null,
          "note": "Propeller shaft lubricated, included in 70K package"
        },
        {
          "ids": [
            3
          ],
          "action": "inspected",
          "cost": null,
          "note": "Cabin air filter inspected (not replaced)"
        },
        {
          "ids": [
            4
          ],
          "action": "inspected",
          "cost": null,
          "note": "Engine air filter inspected (not replaced)"
        }
      ],
      "other": [
        {
          "description": "Fuel system clean",
          "cost": 12.95
        },
        {
          "description": "Shop supplies",
          "cost": 5.57
        },
        {
          "description": "Military VIP discount",
          "cost": -17.33
        }
      ],
      "packageItems": [
        {
          "code": "MOFCM",
          "description": "OEM oil and filter change",
          "scheduleItemId": 1,
          "action": "replaced"
        },
        {
          "code": "MROT",
          "description": "Rotate tires",
          "scheduleItemId": 2,
          "action": "serviced"
        },
        {
          "code": "MLPS",
          "description": "Lubricate propeller shaft",
          "scheduleItemId": 5,
          "action": "serviced"
        },
        {
          "code": "MINSCAF",
          "description": "Inspect cabin air filter",
          "scheduleItemId": 3,
          "action": "inspected"
        },
        {
          "code": "MINSAF",
          "description": "Inspect engine air filter",
          "scheduleItemId": 4,
          "action": "inspected"
        },
        {
          "code": "MINSDAB",
          "description": "Inspect driveshaft boots",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MRPSB",
          "description": "Re-torque propeller shaft bolts",
          "scheduleItemId": null,
          "action": "serviced"
        },
        {
          "code": "MINSBJDC",
          "description": "Inspect ball joints and dust covers",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MINSSL",
          "description": "Inspect steering linkage and boots",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MTNBCB",
          "description": "Tighten nuts and bolts on chassis and body",
          "scheduleItemId": null,
          "action": "serviced"
        },
        {
          "code": "MVIBLDPD",
          "description": "Visually inspect brake linings/drums and pads/discs",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MCDFM",
          "description": "Check driver floor mat",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MRESETLT",
          "description": "Reset maintenance-required light",
          "scheduleItemId": null,
          "action": "serviced"
        }
      ],
      "confidence": "high",
      "sources": [
        "05NOV25.pdf"
      ],
      "notes": "70K service package. Ball joints, driveshaft boots, steering linkage inspected. Customer advised of factory scheduled service due."
    },
    {
      "id": "2026-03-20",
      "date": "2026-03-20",
      "odometer": 74822,
      "shop": "Jim Hudson Toyota, Sumter SC",
      "invoice": "TSCS467040",
      "invoiceTotal": 139.59,
      "paid": 139.59,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 132.57,
          "note": "70K package: oil and filter change (package labor $82.38 + filter + oil + drain washer)"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": null,
          "note": "Tire rotation, included in package"
        },
        {
          "ids": [
            3
          ],
          "action": "inspected",
          "cost": null,
          "note": "Cabin air filter inspected"
        }
      ],
      "other": [
        {
          "description": "Fuel system clean",
          "cost": 12.95
        },
        {
          "description": "Shop supplies",
          "cost": 3.3
        },
        {
          "description": "Military VIP discount",
          "cost": -14.55
        }
      ],
      "packageItems": [
        {
          "code": "MOFCM",
          "description": "OEM oil and filter change",
          "scheduleItemId": 1,
          "action": "replaced"
        },
        {
          "code": "MROT",
          "description": "Rotate tires",
          "scheduleItemId": 2,
          "action": "serviced"
        },
        {
          "code": "MINSCAF",
          "description": "Inspect cabin air filter",
          "scheduleItemId": 3,
          "action": "inspected"
        },
        {
          "code": "MVIBLDPD",
          "description": "Visually inspect brake linings/drums and pads/discs",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MCDFM",
          "description": "Check driver floor mat",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MRESETLT",
          "description": "Reset maintenance-required light",
          "scheduleItemId": null,
          "action": "serviced"
        }
      ],
      "confidence": "high",
      "sources": [
        "20MAY26.pdf",
        "JOSEPH_1_SVCINV_TSCS467040_032026_1_Images.PDF"
      ],
      "notes": "Same ticket appears twice (zip file and standalone PDF). The document is dated 03/20/26 although the zip file is named 20MAY26. Counted once. Second 70K-package service in about 4 months (first was 05NOV25 at 69,748). Confirm this is not a duplicate record."
    },
    {
      "id": "2026-08-07",
      "date": "2026-08-07",
      "odometer": 79994,
      "shop": "Jim Hudson Toyota, Sumter SC",
      "invoice": "TSCS473611",
      "invoiceTotal": 220.52,
      "paid": 220.52,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": 163.57,
          "note": "80K package: oil and filter change (package labor $112.33 + oil + filter + drain washer)"
        },
        {
          "ids": [
            3
          ],
          "action": "replaced",
          "cost": 27.99,
          "note": "Cabin air filter replaced (labor in package)"
        },
        {
          "ids": [
            2
          ],
          "action": "serviced",
          "cost": null,
          "note": "Tire rotation, included in package"
        }
      ],
      "other": [
        {
          "description": "Oil filler cap",
          "cost": 24.73
        },
        {
          "description": "Fuel system clean",
          "cost": 12.95
        },
        {
          "description": "Shop supplies",
          "cost": 4.49
        },
        {
          "description": "Military VIP discount",
          "cost": -22.92
        }
      ],
      "packageItems": [
        {
          "code": "MOFCM",
          "description": "OEM oil and filter change",
          "scheduleItemId": 1,
          "action": "replaced"
        },
        {
          "code": "M883989",
          "description": "A/C cabin air filter replace (front)",
          "scheduleItemId": 3,
          "action": "replaced"
        },
        {
          "code": "MROT",
          "description": "Rotate tires",
          "scheduleItemId": 2,
          "action": "serviced"
        },
        {
          "code": "MVIBLDPD",
          "description": "Visually inspect brake linings/drums and pads/discs",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MCDFM",
          "description": "Check driver floor mat",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MRESETLT",
          "description": "Reset maintenance-required light",
          "scheduleItemId": null,
          "action": "serviced"
        }
      ],
      "confidence": "high",
      "sources": [
        "07AUG26.pdf"
      ],
      "notes": "80K package. Brake linings/pads and rotors visually inspected. Four items recommended but not done are in openRecommendations."
    }
  ],
  "openRecommendations": [
    {
      "serviceId": 14,
      "description": "Front brake pads and rotors",
      "recommendedOn": "2026-08-07",
      "odometer": 79994,
      "estimate": 289.95,
      "estimateNote": "Handwritten price, medium confidence. Struck-through value about $540.59.",
      "source": "07AUG26.pdf"
    },
    {
      "serviceId": 16,
      "description": "Brake fluid",
      "recommendedOn": "2026-08-07",
      "odometer": 79994,
      "estimate": null,
      "estimateNote": "Brake fluid was last flushed 2025-04-03 at 58,883 mi. The reason for the recommendation is not stated on the invoice.",
      "source": "07AUG26.pdf"
    },
    {
      "serviceId": 11,
      "description": "Cooling system",
      "recommendedOn": "2026-08-07",
      "odometer": 79994,
      "estimate": null,
      "estimateNote": "Coolant was last flushed 2025-04-03 at 58,883 mi. Reason not stated on the invoice.",
      "source": "07AUG26.pdf"
    },
    {
      "serviceId": 12,
      "description": "Transmission fluid",
      "recommendedOn": "2026-08-07",
      "odometer": 79994,
      "estimate": null,
      "estimateNote": "Transmission fluid was last flushed 2025-04-03 at 58,883 mi. Reason not stated on the invoice.",
      "source": "07AUG26.pdf"
    }
  ],
  "dataGaps": [
    "No oil service recorded between 58,883 mi (2025-04-03) and 69,748 mi (2025-11-05). The schedule calls for oil every 5K, so a record may be missing or the work was done elsewhere.",
    "No oil change at 25,205 mi (the 25K complimentary visit). The 25K service was rotation and inspection only.",
    "Owner name differs across records: Walker and AutoFair list 'Biji Joseph (Woburn, MA)' and Voss lists 'Daniel Joseph (Dayton, OH)'. All records share the same VIN. Confirm which records belong to this truck and owner before relying on totals.",
    "Delivery date conflict: 20JUN23 invoice shows 13JUL22; other invoices use 02SEP22. Dashboard uses 02SEP22."
  ]
};
