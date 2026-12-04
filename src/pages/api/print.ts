// import type { APIRoute } from 'astro';
// import { ThermalPrinter, PrinterTypes } from 'node-thermal-printer';

// export const POST: APIRoute = async ({ request }) => {
//   const data = await request.json();

//   const printer = new ThermalPrinter({
//     type: PrinterTypes.EPSON, // Or PrinterTypes.STAR
//     interface: 'tcp://192.168.1.100', // Use your printer's IP or 'printer:Your Printer Name'
//   });

//   printer.alignCenter();
//   printer.println(data.text || 'Hello from Astro!');
//   printer.cut();

//   try {
//     await printer.execute();
//     return new Response(JSON.stringify({ success: true }), { status: 200 });
//   } catch (error) {
//     return new Response(JSON.stringify({ success: false, error: String(error) }), { status: 500 });
//   }
// };
