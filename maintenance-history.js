window.TACOMA_MAINTENANCE_HISTORY = {
  "vehicle": "2022 Toyota Tacoma V6 SR5 Access Cab 6' bed",
  "sourceNote": "Transcribed from scanned invoices in 'Scanned Maintenance Docs.zip' and JOSEPH_1_SVCINV_TSCS467040_032026_1_Images.PDF (duplicate of the 20MAY26 file). Added from '[Untitled].pdf' (AutoFair repair orders and CARFAX), the dealer Vehicle Details printout '3TYSZ5AN8NT082901_Information_12012026 (2).pdf', and the 85K packet for 2026-12-01 (repair order 479024, invoice TSCS479024, multi-point inspection and vehicle condition report; combined in 'Maintenance Docs/85k Service Packet (combined).pdf'). Costs follow the invoice. Amounts are invoice values attributed to schedule service IDs from itemList.json. Tax, shop supplies, discounts and non-schedule work stay in 'other'. Bundled services (e.g. rotation labor inside an oil service) have cost null.",
  "costBasis": {
    "gross": "Invoice value of the work performed (what it would cost at the dealer).",
    "paid": "Amount the owner paid out of pocket. Toyota Care and warranty work is $0."
  },
  "visits": [
    {
      "id": "2022-06-30",
      "date": "2022-06-30",
      "odometer": 4,
      "shop": "AutoFair Toyota of Tewksbury, MA",
      "invoice": "28584",
      "invoiceTotal": 0,
      "paid": 0,
      "paidNote": "Pre-delivery service, no charge on the dealer printout",
      "services": [],
      "other": [
        {
          "description": "Pre-delivery service and nitrogen tire fill",
          "cost": 0
        }
      ],
      "confidence": "medium",
      "sources": [
        "[Untitled].pdf",
        "3TYSZ5AN8NT082901_Information_12012026 (2).pdf"
      ],
      "notes": "RO number reads 28504 on the scan and 28584 in the dealer printout text layer; the dealer text layer is used. Predates the 02SEP22 in-service date used on the dashboard. The dealer's first-use date is 07/13/2022."
    },
    {
      "id": "2022-07-14",
      "date": "2022-07-14",
      "odometer": 11,
      "shop": "AutoFair Toyota of Tewksbury, MA",
      "invoice": "29575",
      "invoiceTotal": 0,
      "paid": 0,
      "paidNote": "Inspection, no charge on the dealer printout",
      "services": [],
      "other": [
        {
          "description": "State emissions/safety inspection and sticker",
          "cost": 0
        }
      ],
      "confidence": "medium",
      "sources": [
        "[Untitled].pdf",
        "3TYSZ5AN8NT082901_Information_12012026 (2).pdf"
      ],
      "notes": "Also listed on the CARFAX pages."
    },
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
      "id": "2025-06-06",
      "date": "2025-06-06",
      "odometer": 64065,
      "shop": "AutoFair Toyota of Tewksbury, MA",
      "invoice": "109788",
      "invoiceTotal": null,
      "paid": null,
      "services": [
        {
          "ids": [
            1
          ],
          "action": "replaced",
          "cost": null,
          "note": "Oil and filter change at 64,065 mi. Cost not legible on the scan; the dealer printout shows $0."
        }
      ],
      "other": [
        {
          "description": "Multi-point inspection",
          "cost": 0
        },
        {
          "description": "Radio assembly replaced under Toyota goodwill (claim 551606)",
          "cost": 0
        }
      ],
      "confidence": "medium",
      "sources": [
        "[Untitled].pdf",
        "3TYSZ5AN8NT082901_Information_12012026 (2).pdf"
      ],
      "notes": "Fills the oil gap between 58,883 and 69,748 mi. RO number reads 103288 on the scan and 109788 in the dealer printout text layer; the dealer text layer is used."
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
      "notes": "80K package. Brake linings/pads and rotors visually inspected. Four items were recommended. Front pads/rotors, brake fluid and the coolant exchange were done on 2026-12-01 (invoice TSCS479024). Transmission fluid remains open."
    },
    {
      "id": "2026-12-01",
      "date": "2026-12-01",
      "odometer": 85149,
      "shop": "Jim Hudson Toyota, Sumter SC",
      "invoice": "TSCS479024",
      "invoiceTotal": 911.18,
      "paid": 911.18,
      "paidNote": "Visa approved 12/01/26 17:29 for $911.18. Includes $40.08 tax, $8.86 shop supplies and a $73.06 military VIP discount.",
      "services": [
        {
          "ids": [
            14
          ],
          "action": "replaced",
          "cost": 541.45,
          "note": "Front pads and rotors: rotors 2 x 150.73, pad 79.99, labor 160.00. Intake inspection measured front brake linings at 10 mm before the work. RO showed 548.59."
        },
        {
          "ids": [
            16
          ],
          "action": "serviced",
          "cost": 176.14,
          "note": "Brake fluid exchange: labor 140.45 + BG flush kit 35.69. Last flush 2025-04-03 at 58,883 mi."
        },
        {
          "ids": [
            11
          ],
          "action": "serviced",
          "cost": 204.76,
          "note": "BG coolant exchange with 2 x Super Long Life Coolant (00272-SLLC2): labor 142.66 + parts 62.10. Last coolant flush 2025-04-03 at 58,883 mi, about 26,000 mi earlier."
        }
      ],
      "other": [
        {
          "description": "Fuel system clean (85K package part)",
          "cost": 12.95
        },
        {
          "description": "Shop supplies",
          "cost": 8.86
        },
        {
          "description": "Military VIP discount",
          "cost": -73.06
        },
        {
          "description": "Tax",
          "cost": 40.08
        }
      ],
      "packageItems": [
        {
          "code": "MROT",
          "description": "Rotate tires",
          "scheduleItemId": 2,
          "action": "not performed"
        },
        {
          "code": "MRESETLT",
          "description": "Reset maintenance-required light",
          "scheduleItemId": null,
          "action": "serviced"
        },
        {
          "code": "MCDFM",
          "description": "Check driver floor mat",
          "scheduleItemId": null,
          "action": "inspected"
        },
        {
          "code": "MVIBLDPD",
          "description": "Visually inspect brake linings/drums and pads/discs",
          "scheduleItemId": null,
          "action": "inspected"
        }
      ],
      "inspection": {
        "measuredAt": "Intake, MPI printed 09:59 on 12/01/2026",
        "brakeLiningsMm": {
          "LF": 10,
          "RF": 10,
          "LR": 3,
          "RR": 3
        },
        "tireTread32nds": {
          "LF": 3,
          "RF": 3,
          "LR": 3,
          "RR": 3
        },
        "yellow": [
          "Wiper/washer system (front and rear blades)",
          "Engine air filter"
        ],
        "steering": "Rack leaking fluid (declined, see openRecommendations)"
      },
      "confidence": "high",
      "sources": [
        "85k Repair Order.pdf",
        "85k Invoice.pdf",
        "85k Multi-Point Inspection.pdf",
        "85k Vehicle Condition Report.pdf"
      ],
      "notes": "Costs are from invoice TSCS479024, which supersedes the repair order. Tire rotation was NOT performed: the invoice says the tread was too low to rotate on this visit, and that the 85K service was not performed during the visit. No oil change or driveshaft grease. Transmission fluid exchange was advised and not done. Declined or advised, follow-up 12/31/26: front wipers $56.75, engine air filter $43.46, mount and balance four tires $1,022.80, four-wheel alignment $155.95, rack and pinion $1,808.33. The front pads were replaced with 10 mm of lining measured at intake. The rear linings measured 3 mm, which is in the red band, but the form marks them green."
    }
  ],
  "openRecommendations": [
    {
      "serviceId": 12,
      "description": "Transmission fluid exchange",
      "recommendedOn": "2026-12-01",
      "odometer": 85149,
      "estimate": null,
      "estimateNote": "Advised on invoice TSCS479024, not done. Last flushed 2025-04-03 at 58,883 mi. The schedule has it at 60K and 100K.",
      "source": "85k Invoice.pdf"
    },
    {
      "serviceId": null,
      "description": "Rack and pinion (leaking fluid)",
      "recommendedOn": "2026-12-01",
      "odometer": 85149,
      "estimate": 1808.33,
      "estimateNote": "Declined on invoice TSCS479024. Follow-up 12/31/26. Steering safety item; estimate page shows $1,807.25.",
      "source": "85k Invoice.pdf"
    },
    {
      "serviceId": null,
      "description": "Mount and balance four tires (tread 3/32 in. on all four)",
      "recommendedOn": "2026-12-01",
      "odometer": 85149,
      "estimate": 1022.8,
      "estimateNote": "Declined on invoice TSCS479024. Follow-up 12/31/26. Rotation was skipped because the tread was too low.",
      "source": "85k Invoice.pdf"
    },
    {
      "serviceId": 4,
      "description": "Engine intake air filter",
      "recommendedOn": "2026-12-01",
      "odometer": 85149,
      "estimate": 43.46,
      "estimateNote": "Declined on invoice TSCS479024. Follow-up 12/31/26. Inspection marked yellow.",
      "source": "85k Invoice.pdf"
    },
    {
      "serviceId": null,
      "description": "Front wiper blades (both)",
      "recommendedOn": "2026-12-01",
      "odometer": 85149,
      "estimate": 56.75,
      "estimateNote": "Declined on invoice TSCS479024. Follow-up 12/31/26. Inspection marked yellow.",
      "source": "85k Invoice.pdf"
    },
    {
      "serviceId": null,
      "description": "Four-wheel alignment",
      "recommendedOn": "2026-12-01",
      "odometer": 85149,
      "estimate": 155.95,
      "estimateNote": "Declined on invoice TSCS479024. Follow-up 12/31/26. Road test before and after was done as a check.",
      "source": "85k Invoice.pdf"
    },
    {
      "serviceId": 13,
      "description": "Rear brake linings (measured 3 mm)",
      "recommendedOn": "2026-12-01",
      "odometer": 85149,
      "estimate": null,
      "estimateNote": "Not addressed on invoice TSCS479024. The intake inspection measured 3 mm at both rear wheels, which is in the red band, but the form marks them green. Verify.",
      "source": "85k Multi-Point Inspection.pdf"
    }
  ],
  "dataGaps": [
    "Oil gap 58,883 to 69,748 mi is closed by RO 109788 on 2025-06-06 at 64,065 mi.",
    "No oil change at 25,205 mi (the 25K complimentary visit). The 25K service was rotation and inspection only.",
    "Owner name differs across records: Walker and AutoFair list 'Biji Joseph (Woburn, MA)' and Voss lists 'Daniel Joseph (Dayton, OH)'. All records share the same VIN. Confirm which records belong to this truck and owner before relying on totals.",
    "Delivery date conflict: the 20JUN23 invoice shows 13JUL22, the dealer printout shows first use 07/13/2022 and the 85K RO prints 07/13/22; the other invoices and the dashboard use 02SEP22. Two AutoFair ROs (2022-06-30 and 2022-07-14) predate 02SEP22.",
    "85K invoice TSCS479024 (2026-12-01, 85,149 mi) has no oil change. Oil is due every 5K and the last change was 79,994 mi, 5,155 mi earlier. Confirm with the shop whether the oil was skipped or done elsewhere.",
    "Driveshaft grease (schedule 5) is due at 75K, 80K and 85K. Its last service was 11/05/25 at 69,748 mi, and it is missing from the 80K package and the 85K RO.",
    "Collision repair on 2024-09-30 at 44,775 mi (insurer claim, dealer RO 8013719) is not maintenance and is excluded. Four tires were replaced on 2024-10-17 (dealer RO 8013848); these are likely part of the claim. The 11/27/2024 tire mount is prepaid on body-shop RO DT001-05537-DU.",
    "Dealer printout amounts differ from the record: 2024-02-15 total 353.98 (record 399.21; oil 99.50 vs 68.60), 2024-05-14 total 252.82 incl. recall 108.44 (record 159.08), 2024-07-19 total 140.16 (record 154.88), 2024-10-03 19.99 (record 23.05), 2025-02-24 99.94 (record 111.25). Record values are kept. Verify against the paper invoices.",
    "Dealer printout shows $0 on most RO lines from 2024-11-27 onward and for 2022-09-02, 2023-03-24 and 2023-06-20, so those amounts cannot be verified from the printout. Several package items in the 2025-11-05, 2026-03-20 and 2026-08-07 records are not on the printed RO lines.",
    "Paid amounts: the dealer printout shows warranty-paid $107.19 on 2023-09-13 and $33.75 on 2023-11-21. The record shows paid 112.94 and 33.75. Left unchanged; confirm what was paid out of pocket.",
    "RO number conflicts between the scans and the dealer text layer: 2022-06-30 (28504 vs 28584) and 2025-06-06 (103288 vs 109788). The dealer text layer is used. Also 2025-04-03 reads 104278 on one scan and 104778 in the record; 104778 is kept.",
    "Mileage: the dealer printout shows 79,995 mi on 2026-08-07 (record 79,994) and 49,866 mi on 2024-11-27 (record 49,865). The printout and CARFAX are both dated 12/01/2026 and show 79,995 mi, while the 85K RO reads 85,149 mi on the same day. The warranty chart shows last known mileage 85,149.",
    "Dealer 34073 (2024 collision, tires, 2025-01-29 radio diagnosis) is not named on the printout. The record attributes RO 6124335 to Walker, which is not confirmed.",
    "Powertrain warranty on the dealer printout is 96 months or 80,000 mi, so it is exhausted by mileage. Warranty chart flags are garbled; verify before relying on it for a repair decision.",
    "85K repair order vs invoice: the RO showed a $59.30 package, pads $548.59 and brake fluid $178.36, with coolant and rotation listed as recommended or done. Invoice TSCS479024 shows package $0.00, pads $541.45, brake fluid $176.14, a coolant exchange of $204.76 (done) and rotation not performed. The invoice is used.",
    "The condition report's estimate page quotes pads/rotors $517.82, brake fluid $178.36, BG coolant $245.34 and a total of $1,004.27. The invoice total is $911.18. The dealer printout printed 12/01/2026 does not include RO 479024; its service history ends 08/07/2026."
  ]
};
