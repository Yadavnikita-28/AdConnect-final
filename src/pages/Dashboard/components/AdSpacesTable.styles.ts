import { makeStyles } from '@mui/styles'

export const useAdSpacesTableStyles = makeStyles(() => ({
  card: {
    marginTop: 16,
    borderRadius: 32,
    overflow: 'hidden',
  },
  headerRow: {
    paddingLeft: 24,
    paddingRight: 24,
    paddingTop: 14,
    paddingBottom: 14,
    display: 'grid',
    gridTemplateColumns: '2.2fr 1fr 0.6fr 0.7fr 0.85fr 0.65fr',
    alignItems: 'center',
    columnGap: 16,
    fontSize: 13,
    fontWeight: 700,
  },
  headerCellPrimary: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  headerCell: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  headerLabel: {
    fontSize: 13,
    fontWeight: 800,
  },
  row: {
    paddingLeft: 24,
    paddingRight: 24,
    paddingTop: 16,
    paddingBottom: 16,
    display: 'grid',
    gridTemplateColumns: '2.2fr 1fr 0.6fr 0.7fr 0.85fr 0.65fr',
    rowGap: 10,
    columnGap: 16,
    alignItems: 'center',
    transition: 'all 0.3s ease',
  },
  cellAdSpace: {
    display: 'flex',
    gap: 12,
    alignItems: 'center',
    minWidth: 0,
    overflow: 'hidden',
  },
  image: {
    width: 120,
    height: 72,
    borderRadius: 12,
    objectFit: 'cover',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'scale(1.05)',
    },
  },
  textWrapper: {
    minWidth: 0,
    overflow: 'hidden',
    flex: 1,
  },
  title: {
    fontWeight: 900,
    fontSize: 15,
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    overflow: 'hidden',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    minWidth: 0,
    overflow: 'hidden',
  },
  metaText: {
    fontSize: 12.5,
  },
  priceCell: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    justifyContent: 'center',
  },
  priceValue: {
    fontWeight: 900,
    fontSize: 16,
  },
  pricePeriod: {
    fontSize: 12,
  },
  earningsChip: {
    marginLeft: 0,
    height: 22,
    fontSize: 12,
    fontWeight: 800,
    backgroundColor: 'rgba(34, 197, 94, 0.14)',
    border: '1px solid rgba(34, 197, 94, 0.26)',
    color: '#6ee7b7',
  },
  centerCell: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  valueText: {
    fontWeight: 800,
  },
  inquiriesCell: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  inquiriesBars: {
    display: 'flex',
    gap: 3,
    opacity: 0.8,
  },
  inquiriesBar: {
    width: 4,
    borderRadius: 2,
  },
  totalEarnings: {
    fontWeight: 900,
  },
  actionCell: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
  },
  iconButton: {
    minWidth: 0,
    paddingLeft: 12,
    paddingRight: 12,
    paddingTop: 8,
    paddingBottom: 8,
    borderRadius: 10,
    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      transform: 'scale(1.08)',
    },
  },
}))
