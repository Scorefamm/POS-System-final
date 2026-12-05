import type { APIRoute } from "astro";
import { ThermalPrinter, PrinterTypes } from "node-thermal-printer";
import * as printerDriver from "@thiagoelg/node-printer";

// Required in Astro if your site defaults to static output
export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();

    const printer = new ThermalPrinter({
      type: PrinterTypes.EPSON,
      interface: "printer:PT-210U", // Must use "interface" with the "printer:" prefix
      driver: printerDriver,
      width: 32, // 58mm paper width for PT-210U
    });

    const isConnected = await printer.isPrinterConnected();
    if (!isConnected) {
      const available = printerDriver.getPrinters().map((p) => p.name);
      return new Response(
        JSON.stringify({
          success: false,
          error: `Printer "PT-210U" not found. Available printers: ${available.join(", ") || "None"}`,
        }),
        { status: 404, headers: { "Content-Type": "application/json" } },
      );
    }

    printer.alignCenter();
    printer.println(data.text || "Hello from Astro!");

    // Feed extra lines for manual tearing (PT-210U has no auto-cutter)
    printer.newLine();
    printer.newLine();
    printer.newLine();

    await printer.execute();

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: String(error) }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
};
