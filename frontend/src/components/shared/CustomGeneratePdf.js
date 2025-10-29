import { FilePdfOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { format } from 'date-fns';
import jsPDF from 'jspdf';
import 'jspdf-autotable';


/**
 * Fonction pour générer et télécharger le PDF.
 * @param {Array} tables - Les tableaux à inclure dans le PDF.
 * @param {String} filename - Le nom du fichier PDF.
 */
const generatePDF = (tables, filename, type) => {
    const doc = new jsPDF('landscape');
    let currentY = 10; // Initial Y position

    // Filtrer les tableaux vides
    const filteredTables = tables.filter(table => table.data && table.data.length > 0);

    filteredTables.forEach((table, index) => {
        // Définir la position de départ pour chaque tableau
        let startY = currentY;

        // Titre du tableau
        if (table.title) {
            const pageWidth = doc.internal.pageSize.getWidth();
            doc.setFontSize(20);
            doc.text(table.title, pageWidth / 2, startY, { align: 'center' });
            startY += 10; // Ajouter un espace après le titre
        }

        // Définir les colonnes et les lignes pour le tableau
        const columns = table.columns.map(col => ({ header: col.title, dataKey: col.dataIndex }));
        const rows = table.data.map(row => {
            let rowData = {};
            table.columns.forEach(col => {
                let cellValue = row[col.dataIndex];

                if (cellValue instanceof Date) {
                    cellValue = format(cellValue, "dd/MM/yyyy 'à' HH:mm:ss");
                } else if (col.dataIndex === 'createdAt' || col.dataIndex === 'updatedAt') {
                    cellValue = format(new Date(cellValue), "dd/MM/yyyy 'à' HH:mm:ss");
                } else if (Array.isArray(cellValue)) {
                    cellValue = cellValue.map(item => item.name || item.description || item).join(', ');
                } 
                else if (typeof cellValue === 'object' && cellValue !== null) {
                    if (cellValue.firstname && cellValue.lastname) {
                        cellValue = `${cellValue.firstname} ${cellValue.lastname}`;
                    } else {
                        cellValue = cellValue.name || cellValue.description || JSON.stringify(cellValue);
                    }
                }
                rowData[col.dataIndex] = cellValue;
            });
            return rowData;
        });

        // Générer le tableau dans le PDF
        doc.autoTable({
            head: [columns.map(col => col.header)],
            body: rows.map(row => columns.map(col => row[col.dataKey])),
            startY: startY,
            theme: 'striped',
        });

        // Mettre à jour la position Y pour le prochain tableau
        currentY = doc.lastAutoTable.finalY + 10;

        // Si le type n'est pas "filter" ou si la nouvelle position dépasse la hauteur de la page, ajouter une nouvelle page
        if (type !== "filter" || currentY > doc.internal.pageSize.getHeight() - 20) {
            doc.addPage();
            currentY = 10; // Réinitialiser la position Y pour la nouvelle page
        }
    });

    doc.save(filename);
};


export const DownloadPDFButton = ({ tables, filename}) => (
    <Button 
        onClick={() => generatePDF(tables, filename)}
        className="mb-2 flex items-center">
        <FilePdfOutlined /> PDF
    </Button>
);


/**
 * Fonction pour générer et télécharger le PDF des détails.
 * @param {Object} data - Les données de détails à inclure dans le PDF.
 * @param {String} filename - Le nom du fichier PDF.
 * @param {Array} tableData - Les données du tableau de planification (facultatif).
 */
const generateDetailPDF = ({ data, title = 'Détails', filename = 'details.pdf', tableData = [] }) => {
    const doc = new jsPDF();

    const detailColumns = [
        { title: 'Label', dataIndex: 'label' },
        { title: 'Value', dataIndex: 'value' },
    ];

    const getColumnWidths = (columns, widths = []) => {
        const pageWidth = doc.internal.pageSize.getWidth();
        const tableWidth = pageWidth - 40;
        return columns.reduce((acc, col, index) => {
            acc[index] = { cellWidth: widths[index] ? (widths[index] * tableWidth) / 100 : tableWidth / columns.length };
            return acc;
        }, {});
    };

    // Generate details section
    doc.setFontSize(20);
    doc.text(title, doc.internal.pageSize.getWidth() / 2, 20, { align: 'center' });

    const details = data.map(item => detailColumns.map(col => item[col.dataIndex]));

    doc.autoTable({
        head: [detailColumns.map(col => col.title)],
        body: details,
        startY: 30,
        theme: 'striped',
        styles: {
            cellPadding: 2,
            fontSize: 10,
        },
        tableWidth: 'auto',
        columnStyles: getColumnWidths(detailColumns),
        margin: { left: 20 }
    });

    // Générer le tableau de checklist est nécessaire
    if (tableData.length > 0) {
        
        const tableColumns = [
            {
                title: 'Points à vérifier',
                dataIndex: 'question',
            },
            {
                title: 'Visa',
                dataIndex: 'name',
                align: 'center',
            },
            {
                title: 'OK/NOK',
                dataIndex: 'response',
                align: 'center',
            },
        ];

        const planningTableColumns = tableColumns.map(col => col.title);
        const planningTableRows = tableData.map(item => [
            item.question,
            item.name,
            item.response ? 'OK' : 'NOK',
        ]);

        doc.autoTable({
            head: [planningTableColumns],
            body: planningTableRows,
            startY: doc.lastAutoTable.finalY + 10,
            theme: 'striped',
            styles: {
                cellPadding: 2,
                fontSize: 10,
            },
            tableWidth: 'auto',
            columnStyles: getColumnWidths(tableColumns, [75, 10, 15]),
            margin: { left: 20 }
        });
    }

    doc.save(filename);
};


export const DownloadDetailPDFButton = ({ data, title, filename, tableData }) => {
    return (
        <Button 
            onClick={() => generateDetailPDF({ data, title, filename, tableData })}
            className="mb-2 flex items-center">
            <FilePdfOutlined /> PDF
        </Button>
    );
};


/**
 * Fonction pour générer et télécharger le PDF en fonction du nombre de jours souhaités.
 * @param {Array} tables - Les tableaux à inclure dans le PDF.
 * @param {String} filename - Le nom du fichier PDF.
 */
export const GeneratePDFFilter = (tables, filename, type) => {
    generatePDF(tables, filename, type)
};

