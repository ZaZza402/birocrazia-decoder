import React from "react";
import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { formatEuroCents } from "@/lib/ricevuta-utils";

export interface RicevutaData {
  number: string;
  date: string;
  prestatore: string;
  committente: string;
  description: string;
  grossCents: number;
  withholding: boolean;
  withholdingCents: number;
  netCents: number;
  bolloRequired: boolean;
}

const s = StyleSheet.create({
  page: { padding: 44, fontFamily: "Helvetica", fontSize: 10, color: "#18181b" },
  header: { borderBottomWidth: 3, borderBottomColor: "#18181b", paddingBottom: 16, marginBottom: 22 },
  title: { fontFamily: "Helvetica-Bold", fontSize: 23, lineHeight: 1.15 },
  subtitle: { marginTop: 6, color: "#52525b", fontSize: 10 },
  parties: { flexDirection: "row", marginBottom: 24 },
  party: { width: "50%", paddingRight: 18 },
  label: { fontFamily: "Helvetica-Bold", color: "#52525b", fontSize: 9, marginBottom: 6 },
  text: { lineHeight: 1.45 },
  section: { borderTopWidth: 1, borderTopColor: "#d4d4d8", paddingTop: 12, marginBottom: 18 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 6 },
  amount: { fontFamily: "Helvetica-Bold", marginLeft: 12 },
  total: { flexDirection: "row", justifyContent: "space-between", backgroundColor: "#18181b", color: "#ffffff", padding: 12, marginTop: 5, fontFamily: "Helvetica-Bold", fontSize: 12 },
  note: { color: "#52525b", fontSize: 9, lineHeight: 1.45, marginTop: 12 },
  signature: { marginTop: 28, borderTopWidth: 1, borderTopColor: "#a1a1aa", width: 180, paddingTop: 6, fontSize: 9, color: "#52525b" },
});

export default function RicevutaDocument({ data }: { data: RicevutaData }) {
  const date = data.date.split("-").reverse().join("/");
  return (
    <Document title={`Ricevuta prestazione occasionale ${data.number}`}>
      <Page size="A4" style={s.page}>
        <View style={s.header}>
          <Text style={s.title}>Ricevuta per prestazione{"\n"}di lavoro autonomo occasionale</Text>
          <Text style={s.subtitle}>Numero {data.number} · Data {date}</Text>
        </View>
        <View style={s.parties}>
          <View style={s.party}>
            <Text style={s.label}>Prestatore</Text>
            <Text style={s.text}>{data.prestatore}</Text>
          </View>
          <View style={s.party}>
            <Text style={s.label}>Committente</Text>
            <Text style={s.text}>{data.committente}</Text>
          </View>
        </View>
        <View style={s.section}>
          <Text style={s.label}>Descrizione della prestazione</Text>
          <Text style={s.text}>{data.description}</Text>
        </View>
        <View wrap={false} style={s.section}>
          <View style={s.row}>
            <Text>Compenso lordo</Text>
            <Text style={s.amount}>{formatEuroCents(data.grossCents)}</Text>
          </View>
          <View style={s.row}>
            <Text>Ritenuta d&apos;acconto {data.withholding ? "20%" : "non applicata"}</Text>
            <Text style={s.amount}>- {formatEuroCents(data.withholdingCents)}</Text>
          </View>
          <View style={s.total}>
            <Text>Netto da corrispondere</Text>
            <Text>{formatEuroCents(data.netCents)}</Text>
          </View>
          <Text style={s.note}>
            Prestazione di lavoro autonomo occasionale fuori campo IVA ai sensi dell&apos;art. 5 del DPR 633/1972.
            {data.bolloRequired
              ? " Imposta di bollo di € 2,00 a carico del prestatore, non inclusa nel netto. Assolvere il bollo sull'originale."
              : ""}
          </Text>
          <Text style={s.signature}>Firma del prestatore</Text>
        </View>
      </Page>
    </Document>
  );
}
